import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useMemo, useState } from 'react'
import { SILVER_PALACE_LAUNCH } from '../../../hub/games'
import { openGlobalSearch } from '../../../hub/GlobalSearch'
import { countdown, daysUntil, longDate } from '../../../hub/launch'
import { href } from '../../../hub/route'
import { CHARACTER_BY_SLUG, CHARACTERS, type GearPick, type SpCharacter } from '../characters'
import { EPIPHANIES, type GearInfo, IMPLEMENTS } from '../gear'
import { GUIDE_BY_SLUG, GUIDES, type Guide } from '../guides'
import { CHARACTER_LINKS, type ExternalLink, ROSTER_LINKS } from '../links'
import { type Attribute, ATTRIBUTES, type CombatStyle, IDENTITIES, SKILL_KINDS, SOURCE, STYLES } from '../meta'
import './silverpalace.css'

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

type Tab = 'inicio' | 'personagens' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Visão geral', to: href(GAME) },
  { id: 'personagens', label: 'Personagens', to: href(GAME, 'personagens') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

const attrStyle = (a: Attribute) => ({ '--attr': ATTRIBUTES[a].color }) as CSSProperties
const plainName = (c: SpCharacter) => c.name.replace(/"/g, '')
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

/** 5★ primeiro, depois em ordem alfabética (sem as aspas de "Cinderella") */
const byRarityName = (a: SpCharacter, b: SpCharacter) => b.rarity - a.rarity || plainName(a).localeCompare(plainName(b))
const ORDERED_CHARACTERS = [...CHARACTERS].sort(byRarityName)

/** Silver Palace: visão geral, personagens e guias. `path` é o que vem depois de `#/silver-palace/`. */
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
  // o fundo azul-noite da página inteira (body) é do jogo: some quando sai da seção
  useEffect(() => {
    document.body.dataset.game = GAME
    return () => {
      delete document.body.dataset.game
    }
  }, [])
  // cada página nova começa do topo (a troca de seção já faz isso em Root; aqui é a troca dentro do jogo)
  const pathKey = path.join('/')
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathKey])

  return (
    <div className="pal">
      <a className="hub-skip-link" href="#pal-main">
        Pular para o conteúdo
      </a>
      <LaunchStrip />
      {/* brasão: o nome no centro e o menu dividido dos dois lados, simétrico como a fachada de um palácio */}
      <header className="pal-top">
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
              <a className="pal-back" href="#/">
                Todos os jogos
              </a>
            </li>
          </ul>
        </nav>
      </header>
      <main className="pal-main" id="pal-main">
        {page}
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

/** Retrato numa janela em arco, como as do palácio: a arte de corpo inteiro, cortada no busto. */
function Arch({ c }: { c: SpCharacter }) {
  const [broken, setBroken] = useState(false)
  return (
    <span className="pal-arch" aria-hidden>
      {broken ? <b>{plainName(c)[0]}</b> : <img src={artOf(c.slug)} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} />}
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
    const q = f.q.trim().toLowerCase()
    return CHARACTERS.filter(
      (c) =>
        (!f.attr || c.attribute === f.attr) &&
        (!f.style || c.style === f.style) &&
        (!f.identity || c.identity === f.identity) &&
        (!f.rarity || c.rarity === f.rarity) &&
        (!q || `${c.name} ${c.epithet} ${c.faction} ${c.weapon}`.toLowerCase().includes(q)),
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
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return SP_GEAR_CATALOG.filter((item) => {
      if (kind !== 'all' && item.kind !== kind) return false
      if (!term) return true
      const users = SP_USERS_BY_GEAR.get(item.name) ?? []
      return (
        item.name.toLowerCase().includes(term) ||
        item.info.main.toLowerCase().includes(term) ||
        item.info.effect.toLowerCase().includes(term) ||
        users.some((u) => plainName(u).toLowerCase().includes(term))
      )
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
          {g.tag}, {g.minutes} min de leitura
        </p>
      </header>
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
            <p key={t.slice(0, 40)}>{t}</p>
          ))}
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
                            {cell}
                          </th>
                        ) : (
                          <td key={j}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {b.list && (
            <ul className="pal-list">
              {b.list.map((t) => (
                <li key={t.slice(0, 40)}>{t}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {g.slug === 'equipamentos' && <GearCatalog />}
      <div style={{ margin: '20px 0 6px' }}>
        <button type="button" className="pal-clear-btn" style={{ marginLeft: 0 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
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
