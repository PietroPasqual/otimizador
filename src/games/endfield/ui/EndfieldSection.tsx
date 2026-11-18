import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useMemo, useState } from 'react'
import { href } from '../../../hub/route'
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
import { GUIDE_BY_SLUG, GUIDES, type Guide } from '../guides'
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
import { type EfTeam, TEAM_BY_NAME, teamsOf } from '../teams'
import './endfield.css'

/*
 * Páginas de Arknights: Endfield, no visual do site oficial: fundo claro com linhas de relevo e grade de pontos,
 * blocos amarelo-neon, texto preto, rótulos de painel ("// OPERADORES", "01 / 34") e cartões brancos com a barra da
 * raridade e os ícones de classe e elemento. As classes são `ef-*` e o CSS vem junto com esta parte do site.
 */

const GAME = 'endfield'
const BASE = import.meta.env?.BASE_URL ?? '/'

/** arte oficial (scripts/fetch-endfield-images.py) */
const portraitOf = (slug: string) => `${BASE}endfield/operators/${slug}.webp`
const iconOf = (id: string) => `${BASE}endfield/icons/${id}.webp`

type Tab = 'inicio' | 'operadores' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Visão geral', to: href(GAME) },
  { id: 'operadores', label: 'Operadores', to: href(GAME, 'operadores') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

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

/** Arknights: Endfield: visão geral, operadores e guias. `path` é o que vem depois de `#/endfield/`. */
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
  // o fundo claro da página inteira (body) é do jogo: some quando sai da seção
  useEffect(() => {
    document.body.dataset.game = GAME
    return () => {
      delete document.body.dataset.game
    }
  }, [])
  const pathKey = path.join('/')
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathKey])

  return (
    <div className="ef">
      {/* barra lateral de terminal, como o menu do site oficial: o nome, o menu numerado e o estado do sistema */}
      <header className="ef-side">
        <a className="ef-logo" href={href(GAME)} aria-label="Arknights: Endfield, visão geral">
          <small>Arknights</small>
          <span>Endfield</span>
        </a>
        <nav className="ef-nav" aria-label="Endfield">
          {TABS.map((t, i) => (
            <a key={t.id} href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
              <i aria-hidden>{pad(i + 1)}</i>
              {t.label}
            </a>
          ))}
        </nav>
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
        <a className="ef-back" href="#/">
          ← Todos os jogos
        </a>
      </header>
      <div className="ef-body">
        <main className="ef-main">{page}</main>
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

function Stars({ n }: { n: number }) {
  return (
    <span className={`ef-stars r${n}`} aria-label={`${n} estrelas`}>
      {'★'.repeat(n)}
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

function Portrait({ slug, eager }: { slug: string; eager?: boolean }) {
  const [broken, setBroken] = useState(false)
  useEffect(() => {
    setBroken(false)
  }, [slug])
  if (broken) return <span className="ef-portrait-missing" aria-hidden />
  return <img src={portraitOf(slug)} alt="" width={303} height={386} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBroken(true)} />
}

/** Cartão do operador, como os da página oficial: retrato, barra da raridade, ícones de classe e elemento e o nome. */
function OperatorCard({ o, index }: { o: EfOperator; index?: number }) {
  return (
    <a className={`ef-card r${o.rarity}`} href={href(GAME, 'operadores', o.slug)} style={elStyle(o.element)}>
      <span className="ef-card-art" aria-hidden>
        <Portrait slug={o.slug} />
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

function Overview() {
  const newest = [...OPERATORS].filter((o) => o.version === CURRENT_VERSION || o.version === '1.5')
  const by = (r: number) => OPERATORS.filter((o) => o.rarity === r).length
  return (
    <>
      <section className="ef-hero" aria-labelledby="ef-title">
        <div className="ef-hero-text">
          <Hud>Talos-II · versão {CURRENT_VERSION}</Hud>
          <h1 id="ef-title" className="ef-title">
            <small>Arknights</small> Endfield
          </h1>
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
            <a className="ef-btn ghost" href={href(GAME, 'guias', 'primeiros-passos')}>
              Primeiros passos
            </a>
          </div>
        </div>
        <div className="ef-hero-art" aria-hidden>
          {['argent-flow', 'laevatain', 'si'].map((s) => (
            <span key={s}>
              <img src={portraitOf(s)} alt="" width={303} height={386} decoding="async" />
            </span>
          ))}
        </div>
      </section>

      <section className="ef-sec" aria-labelledby="ef-roster">
        <Hud count={[OPERATORS.length, OPERATORS.length]}>Elenco</Hud>
        <h2 id="ef-roster" className="ef-h2">
          {by(6)} operadores 6★, {by(5)} de 5★ e {by(4)} de 4★
        </h2>
        <ul className="ef-elements">
          {ELEMENT_IDS.map((e) => (
            <li key={e} style={elStyle(e)}>
              <a
                href={href(GAME, 'operadores')}
                onClick={(ev) => {
                  if (!ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !ev.altKey && ev.button === 0) sessionSet('ef:el', e)
                }}
              >
                <Icon id={e} label="" size={36} />
                <b>{ELEMENTS[e].label}</b>
                <span>{OPERATORS.filter((o) => o.element === e).length} operadores</span>
              </a>
            </li>
          ))}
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

type Filter = { el?: ElementId; cls?: ClassId; rarity?: number; q?: string }

function OperatorList() {
  const [f, setF] = useState<Filter>(() => ({ el: (sessionTake('ef:el') as ElementId | null) ?? undefined }))
  const list = useMemo(() => {
    const q = (f.q ?? '').trim().toLowerCase()
    return OPERATORS.filter(
      (o) =>
        (!f.el || o.element === f.el) &&
        (!f.cls || o.cls === f.cls) &&
        (!f.rarity || o.rarity === f.rarity) &&
        (!q || o.name.toLowerCase().includes(q) || o.role.toLowerCase().includes(q)),
    )
  }, [f])
  const toggle = <K extends 'el' | 'cls' | 'rarity'>(k: K, v: Filter[K]) => setF((p) => ({ ...p, [k]: p[k] === v ? undefined : v }))
  const any = Boolean(f.el || f.cls || f.rarity || (f.q ?? '').trim())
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
          placeholder="Buscar operador…"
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
          <Portrait slug={o.slug} eager />
        </div>
        <div className="ef-op-id">
          <Hud>Operador · versão {o.version}</Hud>
          <Stars n={o.rarity} />
          <h1 id="ef-op-name" className="ef-title small">
            {o.name}
          </h1>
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
              <li key={k} style={{ '--w': o.attrs[k] / maxAttr } as CSSProperties}>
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

function GuideCards() {
  return (
    <ol className="ef-guides">
      {GUIDES.map((g, i) => (
        <li key={g.slug}>
          <a href={href(GAME, 'guias', g.slug)}>
            <span className="ef-guide-n" aria-hidden>
              {pad(i + 1)}
            </span>
            <b>{g.title}</b>
            <span>{g.lead}</span>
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
      <p className="ef-lead">Mecânicas de combate, reações Arts, catálogo de equipamentos T4, tipos de arma e times prontos para Arknights: Endfield.</p>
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
      <Hud count={[n, GUIDES.length]}>Guia</Hud>
      <h1 id="ef-guide-title" className="ef-title small">
        {g.title}
      </h1>
      <p className="ef-lead">{g.lead}</p>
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
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
          {s.list && (
            <ul>
              {s.list.map((li) => (
                <li key={li.slice(0, 40)}>{li}</li>
              ))}
            </ul>
          )}
          {s.showcase === 'gear-sets' && <GearSetsShowcase />}
          {s.showcase === 'weapon-types' && <WeaponTypesShowcase />}
          {s.teams && (
            <div className="ef-teams">
              {s.teams.map((name) => (
                <TeamCard key={name} t={TEAM_BY_NAME[name]} />
              ))}
            </div>
          )}
        </section>
      ))}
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

/** Catálogo completo dos 16 sets T4 de Talos-II com suas 3 peças canônicas e efeitos. */
function GearSetsShowcase() {
  return (
    <div className="ef-showcase-sets" aria-label="Catálogo de sets T4">
      {GEAR_SETS.map((s) => (
        <GearSetVisual key={s.slug} info={s} compact />
      ))}
    </div>
  )
}

const WEAPON_TYPE_NOTES: Record<Exclude<WeaponId, 'funnel'>, string> = {
  sword: 'Ataques rápidos e janela segura para desviar; concentra opções de dano Físico, Crio, calor e cura.',
  'great-sword': 'Golpes pesados com alto Stagger e escalonamento em Força, Vontade, escudos ou Final Strike.',
  polearm: 'Alcance médio e boa geração de combo/Ultimate; forte presença entre Vanguardas e Guardas.',
  handcannon: 'Ataque à distância focado em Crítico, explosões Arts ou manutenção de Calor e Crio.',
  'arts-unit': 'Conjuração de infusões, Arts Intensity e suporte de dano ou cura (inclui Funis como o da Arcane).',
}

/** As 5 famílias de arma (mais Funil), com ícone oficial da categoria e exemplos 6★. */
function WeaponTypesShowcase() {
  const types: Exclude<WeaponId, 'funnel'>[] = ['sword', 'great-sword', 'polearm', 'handcannon', 'arts-unit']
  return (
    <ul className="ef-showcase-wtypes" aria-label="Tipos de arma">
      {types.map((type) => {
        const examples = WEAPONS_CATALOG.filter((w) => w.type === type && w.rarity === 6).slice(0, 4)
        return (
          <li key={type} className="ef-wtype-card">
            <div className="ef-wtype-head">
              <WeaponTypeIcon weapon={type} size={36} />
              <div>
                <b>{type === 'arts-unit' ? `${WEAPONS[type]} / Funil` : WEAPONS[type]}</b>
                <small>{WEAPONS_CATALOG.filter((w) => w.type === type).length} armas catalogadas</small>
              </div>
            </div>
            <p>{WEAPON_TYPE_NOTES[type]}</p>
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
