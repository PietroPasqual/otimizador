import { type CSSProperties, type ReactNode, useEffect, useMemo, useState } from 'react'
import { HubMark } from '../../../hub/Home'
import { href } from '../../../hub/route'
import { CHARACTER_BY_SLUG, CHARACTERS, type GearPick, type SpCharacter } from '../characters'
import { EPIPHANIES, type GearInfo, IMPLEMENTS } from '../gear'
import { GUIDE_BY_SLUG, GUIDES, type Guide } from '../guides'
import { CHARACTER_LINKS, type ExternalLink, ROSTER_LINKS } from '../links'
import { type Attribute, ATTRIBUTES, type CombatStyle, IDENTITIES, SKILL_KINDS, SOURCE, STYLES } from '../meta'

const GAME = 'silver-palace'
const RELEASE = new Date('2026-12-14T00:00:00')

type Tab = 'inicio' | 'personagens' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Visão geral', to: href(GAME) },
  { id: 'personagens', label: 'Personagens', to: href(GAME, 'personagens') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

const attrStyle = (a: Attribute) => ({ '--attr': ATTRIBUTES[a].color }) as CSSProperties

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
  } else if (first === 'personagens' && CHARACTER_BY_SLUG[second]) {
    tab = 'personagens'
    title = `${CHARACTER_BY_SLUG[second].name.replace(/"/g, '')} · Silver Palace`
    page = <CharacterPage c={CHARACTER_BY_SLUG[second]} />
  } else if (first === 'guias' && !second) {
    tab = 'guias'
    title = 'Guias · Silver Palace'
    page = <GuideList />
  } else if (first === 'guias' && GUIDE_BY_SLUG[second]) {
    tab = 'guias'
    title = `${GUIDE_BY_SLUG[second].title} · Silver Palace`
    page = <GuidePage g={GUIDE_BY_SLUG[second]} />
  } else page = <NotFound />

  useEffect(() => {
    document.title = title
  }, [title])
  // a faixa listrada do topo da página (body::before) fica prateada nas páginas do jogo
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
    <div className="hub sp">
      <header className="hub-top sp-top">
        <a className="hub-brand" href="#/" title="Voltar para a lista de jogos">
          <HubMark />
          <span className="hub-wordmark">
            <b>Otimizador</b>
            <small>← todos os jogos</small>
          </span>
        </a>
        <a className="sp-logo" href={href(GAME)}>
          <span>Silver</span> Palace
        </a>
        <nav className="sp-tabs" aria-label="Silver Palace">
          {TABS.map((t) => (
            <a key={t.id} href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
              {t.label}
            </a>
          ))}
        </nav>
      </header>
      <main className="hub-main sp-main">{page}</main>
      <footer className="hub-foot">
        Dados do beta fechado "Dichotomy" (2026), resumidos e traduzidos do{' '}
        <a href={`${SOURCE.url}/guides`} target="_blank" rel="noreferrer">
          {SOURCE.name}
        </a>{' '}
        e conferidos em {SOURCE.checked}. Arte dos personagens do site oficial. O jogo ainda não saiu: kits e números podem mudar. Silver Palace é da Elementa; este é um
        projeto de fã, sem afiliação.
      </footer>
    </div>
  )
}

/* ------------------------------------------------------------------ peças comuns */

const BASE = import.meta.env?.BASE_URL ?? '/'
/** arte oficial (scripts/fetch-silverpalace-images.py): avatar redondo e arte de corpo inteiro */
const avatarOf = (slug: string) => `${BASE}silverpalace/avatars/${slug}.webp`
export const artOf = (slug: string) => `${BASE}silverpalace/art/${slug}.webp`

function Portrait({ c, size = 'm' }: { c: SpCharacter; size?: 's' | 'm' }) {
  // se a imagem não carregar, ficam as iniciais na cor do atributo
  const [broken, setBroken] = useState(false)
  const initials = c.name
    .replace(/"/g, '')
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
  return (
    <span className={`sp-portrait sp-portrait-${size} r${c.rarity}`} style={attrStyle(c.attribute)} aria-hidden>
      {broken ? (
        <b>{initials}</b>
      ) : (
        <img src={avatarOf(c.slug)} alt="" width={64} height={64} loading="lazy" decoding="async" onError={() => setBroken(true)} />
      )}
    </span>
  )
}

/** Arte de corpo inteiro na ficha do personagem. */
function CharacterArt({ c }: { c: SpCharacter }) {
  return (
    <div className={`sp-art r${c.rarity}`} style={attrStyle(c.attribute)}>
      <img src={artOf(c.slug)} alt={`Arte oficial de ${c.name}`} decoding="async" />
      <i aria-label={`${c.rarity} estrelas`}>{'★'.repeat(c.rarity)}</i>
    </div>
  )
}

function AttrChip({ a }: { a: Attribute }) {
  return (
    <span className="sp-chip sp-attr" style={attrStyle(a)} title={`${a}: ${ATTRIBUTES[a].label}`}>
      <span className="sp-dot" aria-hidden />
      {a}
    </span>
  )
}

function StyleChip({ s }: { s: CombatStyle }) {
  return (
    <span className="sp-chip" title={`${s}: ${STYLES[s].text}`}>
      {STYLES[s].label}
    </span>
  )
}

function CharCard({ c }: { c: SpCharacter }) {
  return (
    <a className="sp-card" href={href(GAME, 'personagens', c.slug)} style={attrStyle(c.attribute)}>
      <Portrait c={c} />
      <span className="sp-card-text">
        <b>{c.name}</b>
        <small>
          <span className={`sp-stars r${c.rarity}`} aria-label={`${c.rarity} estrelas`}>
            {'★'.repeat(c.rarity)}
          </span>{' '}
          {c.epithet}
        </small>
        <span className="sp-card-tags">
          <AttrChip a={c.attribute} />
          <StyleChip s={c.style} />
        </span>
      </span>
    </a>
  )
}

function PageHead({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <section className="hub-hero sp-head">
      <p className="hub-kicker">{kicker}</p>
      <h1>{title}</h1>
      {children}
    </section>
  )
}

/** Aviso de que tudo vem dos betas fechados: o jogo ainda não saiu. */
function BetaNotice({ compact }: { compact?: boolean }) {
  return (
    <aside className={`sp-beta${compact ? ' compact' : ''}`} role="note" aria-label="Aviso sobre os dados">
      <b>Dados do beta</b>
      <span>
        Tudo nestas páginas vem dos testes fechados de 2026, principalmente o beta "Dichotomy" (julho a agosto). Habilidades, números, sets e até personagens podem mudar
        no lançamento de 14/12/2026.
      </span>
    </aside>
  )
}

function LinkList({ links }: { links: ExternalLink[] }) {
  return (
    <ul className="sp-links">
      {links.map((l) => (
        <li key={l.url}>
          <a href={l.url} target="_blank" rel="noreferrer">
            <b>{l.site}</b>
            <small>{l.what}</small>
            <span aria-hidden>↗</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/* ------------------------------------------------------------------ visão geral */

function daysTo(d: Date) {
  return Math.ceil((d.getTime() - Date.now()) / 86_400_000)
}

function Overview() {
  const days = daysTo(RELEASE)
  const roster = [...CHARACTERS].sort(byRarityName)
  return (
    <>
      <section className="sp-hero">
        <div>
          <p className="hub-kicker">Guia em português</p>
          <h1>Silver Palace</h1>
          <p>
            RPG de ação gacha da Elementa, numa Silvernia vitoriana movida a Silverium. Aqui estão as fichas dos 15 personagens do beta e os sistemas explicados:
            ressonância, montagem de time, equipamentos e gacha.
          </p>
          <div className="sp-cta">
            <a className="sp-btn primary" href={href(GAME, 'personagens')}>
              Ver personagens
            </a>
            <a className="sp-btn" href={href(GAME, 'guias', 'visao-geral')}>
              Começar pelo básico
            </a>
          </div>
        </div>
        <div className="sp-hero-side">
        <div className="sp-hero-art" aria-hidden>
          {['hugin', 'cinderella', 'red-rose'].map((slug) => (
            <img key={slug} src={artOf(slug)} alt="" decoding="async" />
          ))}
        </div>
        <dl className="sp-release">
          <div>
            <dt>Lançamento</dt>
            <dd>14/12/2026</dd>
          </div>
          <div>
            <dt>{days > 0 ? 'Faltam' : 'Status'}</dt>
            <dd>{days > 0 ? `${days} ${days === 1 ? 'dia' : 'dias'}` : 'Lançado'}</dd>
          </div>
          <div>
            <dt>Plataformas</dt>
            <dd>PC, PS5, iOS, Android</dd>
          </div>
        </dl>
        </div>
      </section>

      <BetaNotice />

      <section className="sp-block" aria-labelledby="sp-top">
        <div className="sp-block-head">
          <h2 id="sp-top">Personagens</h2>
          <a href={href(GAME, 'personagens')}>Filtrar por atributo e estilo →</a>
        </div>
        <ul className="sp-grid">
          {roster.map((c) => (
            <li key={c.slug}>
              <CharCard c={c} />
            </li>
          ))}
        </ul>
      </section>

      <section className="sp-block" aria-labelledby="sp-attrs">
        <div className="sp-block-head">
          <h2 id="sp-attrs">Elenco por atributo</h2>
          <a href={href(GAME, 'guias', 'ressonancia')}>Como funciona a ressonância →</a>
        </div>
        <ul className="sp-attr-grid">
          {(Object.keys(ATTRIBUTES) as Attribute[]).map((a) => {
            const members = CHARACTERS.filter((c) => c.attribute === a)
            return (
              <li key={a} style={attrStyle(a)}>
                <p className="sp-attr-name">
                  <span className="sp-dot" aria-hidden />
                  <b>{a}</b> <small>{ATTRIBUTES[a].label}</small>
                </p>
                <p className="sp-attr-effect">
                  <b>{ATTRIBUTES[a].effect}</b>: {ATTRIBUTES[a].effectText}
                </p>
                <p className="sp-attr-members">
                  {members.length
                    ? members.map((c, i) => (
                        <span key={c.slug}>
                          {i > 0 && ', '}
                          <a href={href(GAME, 'personagens', c.slug)}>{c.name}</a>
                        </span>
                      ))
                    : 'Nenhum personagem jogável ainda'}
                </p>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="sp-block" aria-labelledby="sp-guides">
        <div className="sp-block-head">
          <h2 id="sp-guides">Guias</h2>
          <a href={href(GAME, 'guias')}>Todos os guias →</a>
        </div>
        <GuideCards />
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ lista de personagens */

/** 5★ primeiro, depois em ordem alfabética (sem aspas no nome) */
const byRarityName = (a: SpCharacter, b: SpCharacter) => b.rarity - a.rarity || a.name.replace(/"/g, '').localeCompare(b.name.replace(/"/g, ''))

type Filter = { attr: Attribute | null; style: CombatStyle | null; rarity: 4 | 5 | null }

function CharacterList() {
  const [f, setF] = useState<Filter>({ attr: null, style: null, rarity: null })
  const list = useMemo(
    () =>
      CHARACTERS.filter((c) => (!f.attr || c.attribute === f.attr) && (!f.style || c.style === f.style) && (!f.rarity || c.rarity === f.rarity)).sort(
        byRarityName,
      ),
    [f],
  )
  const attrs = (Object.keys(ATTRIBUTES) as Attribute[]).filter((a) => CHARACTERS.some((c) => c.attribute === a))
  return (
    <>
      <PageHead kicker="Silver Palace" title="Personagens">
        <p>Os 15 personagens jogáveis do beta. Abra uma ficha para ver o kit, a rotação, o melhor equipamento e os parceiros.</p>
      </PageHead>
      <BetaNotice />
      <div className="sp-filters" role="group" aria-label="Filtros">
        <FilterRow label="Atributo" value={f.attr} options={attrs.map((a) => [a, a])} onChange={(attr) => setF({ ...f, attr })} />
        <FilterRow
          label="Estilo"
          value={f.style}
          options={(Object.keys(STYLES) as CombatStyle[]).map((s) => [s, STYLES[s].label])}
          onChange={(style) => setF({ ...f, style })}
        />
        <FilterRow
          label="Raridade"
          value={f.rarity}
          options={[
            [5, '5★'],
            [4, '4★'],
          ]}
          onChange={(rarity) => setF({ ...f, rarity })}
        />
      </div>
      <p className="sp-count" aria-live="polite">
        {list.length} {list.length === 1 ? 'personagem' : 'personagens'}
      </p>
      {list.length ? (
        <ul className="sp-grid">
          {list.map((c) => (
            <li key={c.slug}>
              <CharCard c={c} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="sp-empty">
          Nenhum personagem com esses filtros.{' '}
          <button type="button" className="linkish" onClick={() => setF({ attr: null, style: null, rarity: null })}>
            Limpar filtros
          </button>
        </p>
      )}
      <section className="sp-block sp-more" aria-labelledby="sp-roster-links">
        <div className="sp-block-head">
          <h2 id="sp-roster-links">Outras páginas sobre o elenco</h2>
        </div>
        <LinkList links={ROSTER_LINKS} />
      </section>
    </>
  )
}

function FilterRow<T extends string | number>({ label, value, options, onChange }: { label: string; value: T | null; options: [T, string][]; onChange: (v: T | null) => void }) {
  return (
    <div className="sp-filter">
      <span>{label}</span>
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
  const idx = CHARACTERS.indexOf(c)
  const prev = CHARACTERS[(idx - 1 + CHARACTERS.length) % CHARACTERS.length]
  const next = CHARACTERS[(idx + 1) % CHARACTERS.length]
  const twin = c.sameKitAs ? CHARACTER_BY_SLUG[c.sameKitAs] : CHARACTERS.find((o) => o.sameKitAs === c.slug)
  return (
    <article className="sp-char" style={attrStyle(c.attribute)}>
      <nav className="sp-crumbs" aria-label="Caminho">
        <a href={href(GAME)}>Silver Palace</a> / <a href={href(GAME, 'personagens')}>Personagens</a> / <span>{c.name}</span>
      </nav>

      <header className="sp-char-head">
        <CharacterArt c={c} />
        <div className="sp-char-id">
          <p className="hub-kicker">
            {c.role} · {c.faction}
          </p>
          <h1>{c.name}</h1>
          <p className="sp-epithet">{c.epithet}</p>
          <p className="sp-card-tags">
            <span className="sp-chip">{'★'.repeat(c.rarity)}</span>
            <AttrChip a={c.attribute} />
            <StyleChip s={c.style} />
            <span className="sp-chip" title={IDENTITIES[c.identity].text}>
              {IDENTITIES[c.identity].label}
            </span>
            <span className="sp-chip">{c.weapon}</span>
          </p>
        </div>
        <div className="sp-verdict">
          <p>Resumo</p>
          <p>{c.verdict}</p>
        </div>
      </header>

      <BetaNotice compact />

      {twin && (
        <p className="sp-note">
          {c.name} e <a href={href(GAME, 'personagens', twin.slug)}>{twin.name}</a> são as duas versões do Detetive: mesmo kit e mesmos stats base, com multiplicadores
          diferentes. Você escolhe uma no início do jogo.
        </p>
      )}

      <dl className="sp-facts">
        <div>
          <dt>HP (nv. 80)</dt>
          <dd>{c.stats.hp.toLocaleString('pt-BR')}</dd>
        </div>
        <div>
          <dt>ATK (nv. 80)</dt>
          <dd>{c.stats.atk.toLocaleString('pt-BR')}</dd>
        </div>
        <div>
          <dt>DEF (nv. 80)</dt>
          <dd>{c.stats.def.toLocaleString('pt-BR')}</dd>
        </div>
        <div>
          <dt>Dificuldade</dt>
          <dd>{c.difficulty}</dd>
        </div>
        <div>
          <dt>Tempo em campo</dt>
          <dd>{c.fieldTime}</dd>
        </div>
        <div className="wide">
          <dt>Recurso</dt>
          <dd>{c.resource}</dd>
        </div>
      </dl>

      <section className="sp-sec" aria-labelledby="sec-play">
        <h2 id="sec-play">Como jogar</h2>
        <p>{c.howTo}</p>
        <ol className="sp-steps">
          {c.rotation.map(([what, why]) => (
            <li key={what}>
              <b>{what}</b>
              <span>{why}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="sp-sec" aria-labelledby="sec-skills">
        <h2 id="sec-skills">Habilidades</h2>
        <ul className="sp-skills">
          {c.skills.map((s) => (
            <li key={s.name}>
              <p className="sp-skill-kind">{SKILL_KINDS[s.kind]}</p>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sp-sec" aria-labelledby="sec-build">
        <h2 id="sec-build">Build</h2>
        <p className="sp-sub">
          Implementos e Epifania têm stats fixos: a escolha do set é feita uma vez. <a href={href(GAME, 'guias', 'equipamentos')}>Como funciona o equipamento →</a>
        </p>
        <div className="sp-build">
          <GearColumn title="Implementos (4 peças)" picks={c.implementsPicks} table={IMPLEMENTS} />
          <GearColumn title="Epifania" picks={c.epiphanyPicks} table={EPIPHANIES} />
        </div>
      </section>

      <section className="sp-sec" aria-labelledby="sec-team">
        <h2 id="sec-team">No time</h2>
        <div className="sp-pros">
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
        <h3 className="sp-h3">Melhores parceiros</h3>
        <PairList pairs={c.partners} />
        {c.avoid?.length ? (
          <>
            <h3 className="sp-h3">Combinam mal</h3>
            <PairList pairs={c.avoid} bad />
          </>
        ) : null}
      </section>

      <section className="sp-sec" aria-labelledby="sec-psy">
        <h2 id="sec-psy">Psyches</h2>
        <p className="sp-sub">As seis melhorias desbloqueadas com cópias do personagem.</p>
        <ol className="sp-psy">
          {c.psyches.map(([name, text]) => (
            <li key={name}>
              <b>{name}</b>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="sp-sec" aria-labelledby="sec-about">
        <h2 id="sec-about">Quem é</h2>
        <p>{c.about}</p>
      </section>

      <section className="sp-sec" aria-labelledby="sec-links">
        <h2 id="sec-links">Outras páginas sobre {c.name}</h2>
        <p className="sp-sub">Sites de guias em inglês. Todos usam dados dos betas fechados, e às vezes discordam entre si: confira a data de cada página.</p>
        <LinkList links={CHARACTER_LINKS[c.slug] ?? []} />
      </section>

      <nav className="sp-pager" aria-label="Outros personagens">
        <a href={href(GAME, 'personagens', prev.slug)}>
          <small>← Anterior</small>
          <b>{prev.name}</b>
        </a>
        <a href={href(GAME, 'personagens', next.slug)}>
          <small>Próximo →</small>
          <b>{next.name}</b>
        </a>
      </nav>
    </article>
  )
}

function GearColumn({ title, picks, table }: { title: string; picks: GearPick[]; table: Record<string, GearInfo> }) {
  return (
    <div className="sp-gear">
      <h3>{title}</h3>
      <ul>
        {picks.map((p) => {
          const info = table[p.name]
          return (
            <li key={p.name} className={p.best ? 'best' : undefined}>
              <p className="sp-gear-name">
                <span className="sp-chip">{p.best ? 'Melhor' : 'Alternativa'}</span>
                <b>{p.name}</b>
                {info?.level ? <small>nv. {info.level}</small> : null}
              </p>
              {info && (
                <p className="sp-gear-effect">
                  <i>{info.main}.</i> {info.effect}
                </p>
              )}
              <p className="sp-gear-why">{p.why}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function PairList({ pairs, bad }: { pairs: { slug: string; why: string }[]; bad?: boolean }) {
  return (
    <ul className={`sp-pairs${bad ? ' bad' : ''}`}>
      {pairs.map((p) => {
        const o = CHARACTER_BY_SLUG[p.slug]
        if (!o) return null
        return (
          <li key={p.slug}>
            <a href={href(GAME, 'personagens', o.slug)} style={attrStyle(o.attribute)}>
              <Portrait c={o} size="s" />
              <span>
                <b>{o.name}</b>
                <small>{p.why}</small>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/* ------------------------------------------------------------------ guias */

function GuideCards() {
  return (
    <ul className="sp-guides">
      {GUIDES.map((g) => (
        <li key={g.slug}>
          <a href={href(GAME, 'guias', g.slug)}>
            <span className="sp-chip">{g.tag}</span>
            <b>{g.title}</b>
            <small>{g.summary}</small>
            <em>{g.minutes} min de leitura</em>
          </a>
        </li>
      ))}
    </ul>
  )
}

function GuideList() {
  return (
    <>
      <PageHead kicker="Silver Palace" title="Guias">
        <p>Os sistemas do jogo explicados em português, do básico ao gacha.</p>
      </PageHead>
      <GuideCards />
    </>
  )
}

function GuidePage({ g }: { g: Guide }) {
  const idx = GUIDES.indexOf(g)
  const next = GUIDES[idx + 1]
  return (
    <article className="sp-guide">
      <nav className="sp-crumbs" aria-label="Caminho">
        <a href={href(GAME)}>Silver Palace</a> / <a href={href(GAME, 'guias')}>Guias</a> / <span>{g.title}</span>
      </nav>
      <PageHead kicker={`${g.tag} · ${g.minutes} min`} title={g.title}>
        <p>{g.summary}</p>
      </PageHead>
      {g.blocks.map((b, i) => (
        <section key={b.h ?? i} className="sp-sec">
          {b.h && <h2>{b.h}</h2>}
          {b.p?.map((t) => (
            <p key={t.slice(0, 40)}>{t}</p>
          ))}
          {b.table && (
            <div className="sp-table-wrap">
              <table className="sp-table">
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
                      {r.map((cell, j) => (j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {b.list && (
            <ul className="sp-list">
              {b.list.map((t) => (
                <li key={t.slice(0, 40)}>{t}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <p className="sp-src">
        Baseado em{' '}
        <a href={`${SOURCE.url}${g.source}`} target="_blank" rel="noreferrer">
          {SOURCE.name}
        </a>
        , resumido e traduzido.
      </p>
      <nav className="sp-pager" aria-label="Outros guias">
        <a href={href(GAME, 'guias')}>
          <small>← Voltar</small>
          <b>Todos os guias</b>
        </a>
        {next ? (
          <a href={href(GAME, 'guias', next.slug)}>
            <small>Próximo →</small>
            <b>{next.title}</b>
          </a>
        ) : (
          <a href={href(GAME, 'personagens')}>
            <small>Próximo →</small>
            <b>Personagens</b>
          </a>
        )}
      </nav>
    </article>
  )
}

function NotFound() {
  return (
    <PageHead kicker="Silver Palace" title="Página não encontrada">
      <p>
        Esse endereço não existe. Volte para a <a href={href(GAME)}>visão geral</a> ou veja os <a href={href(GAME, 'personagens')}>personagens</a>.
      </p>
    </PageHead>
  )
}
