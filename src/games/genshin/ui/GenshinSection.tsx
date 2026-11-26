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
import { CHARACTER_BY_SLUG, CHARACTERS, type GiCharacter, type GiGearPick } from '../characters'
import { CUTOUT_SLUGS } from '../cutouts'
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
  WEAPON_TYPE_ICONS,
} from '../meta'
import { analyzeGenshinTeam } from '../teamAnalyzer'
import '../../../hub/motion.css'
import './genshin.css'
import './genshin-motion.css'
import './genshin-skin.css'
import './genshin-ux.css'

/*
 * Genshin Impact — "Crônicas de Teyvat".
 * Arquitetura própria, inspirada em genshin.hoyoverse.com: palco noturno de Celestia em largura total com a lista de
 * nações à esquerda (como a página oficial de Personagens), carrossel inferior de retratos em losango, atlas das Sete
 * Nações em sanfona, roda das Sete Visões com linhas de reação, cartas de Desejo verticais 3:4 e ficha no estilo do
 * menu de personagem do jogo, com mapa estelar interativo das Constelações.
 */

const GAME = 'genshin'
const BASE = import.meta.env?.BASE_URL ?? '/'

const avatarOf = (slug: string) => `${BASE}genshin/avatars/${slug}.webp`
const cardOf = (slug: string) => `${BASE}genshin/cards/${slug}.webp`
/** O personagem recortado da página oficial de Personagens (scripts/fetch-hoyo-site-backgrounds.py). */
const cutoutOf = (slug: string) => `${BASE}genshin/cutouts/${slug}.webp`
const artOf = (slug: string) => `${BASE}genshin/art/${slug}.webp`
/** Retrato grande de um personagem: recorte oficial quando existe, senão a ilustração. */
const portraitOf = (slug: string) => (CUTOUT_SLUGS.has(slug) ? cutoutOf(slug) : artOf(slug))
const portraitKind = (slug: string) => (CUTOUT_SLUGS.has(slug) ? 'is-cutout' : 'is-art')
const elIconOf = (el: GiElement) => `${BASE}genshin/elements/${ELEMENTS[el].icon}.webp`
const wpTypeIconOf = (w: GiWeaponType) => `${BASE}genshin/weapon-types/${WEAPON_TYPE_ICONS[w]}.webp`
const artifactIconOf = (slug: string) => `${BASE}genshin/artifacts/${slug}.webp`
const weaponIconOf = (slug: string) => `${BASE}genshin/weapons/${slug}.webp`
const uiAssetOf = (name: string) => `${BASE}genshin/ui/${name}.webp`
/** Paisagem da nação na página oficial de Personagens (scripts/fetch-hoyo-site-backgrounds.py). */
const nationBgOf = (region: GiRegion) => `${BASE}genshin/ui/nations/${region.toLowerCase()}.webp`
const nationStyle = (region: GiRegion) => ({ '--gi-nation-bg': `url("${nationBgOf(region)}")` }) as CSSProperties

/** Ponto focal fino para os retratos 3:4 nos cartões e para a splash inteira no dossiê. */
const GI_CARD_POS: Record<string, string> = {
  arlecchino: '50% 6%',
  bennett: '52% 8%',
  clorinde: '50% 6%',
  columbina: '50% 6%',
  escoffier: '50% 6%',
  flins: '50% 6%',
  furina: '50% 4%',
  iansan: '50% 10%',
  ineffa: '50% 6%',
  kazuha: '48% 8%',
  mavuika: '50% 4%',
  nahida: '50% 6%',
  raiden: '48% 8%',
  skirk: '50% 6%',
  varesa: '50% 6%',
}

type Tab = 'inicio' | 'personagens' | 'equipamentos' | 'times' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Início', to: href(GAME) },
  { id: 'personagens', label: 'Personagens', to: href(GAME, 'personagens') },
  { id: 'equipamentos', label: 'Equipamentos', to: href(GAME, 'equipamentos') },
  { id: 'times', label: 'Times', to: href(GAME, 'times') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

const ELEMENT_ORDER: GiElement[] = ['Pyro', 'Hydro', 'Anemo', 'Electro', 'Dendro', 'Cryo', 'Geo']
const WEAPON_TYPES: GiWeaponType[] = ['Espada', 'Espadão', 'Lança', 'Arco', 'Catalisador']
const REGIONS: GiRegion[] = ['Mondstadt', 'Liyue', 'Inazuma', 'Sumeru', 'Fontaine', 'Natlan', 'Snezhnaya']

/** As Sete Nações de Teyvat (ordem oficial do site e do jogo), cada uma com a Visão do seu Arconte. */
const NATIONS: { id: GiRegion; el: GiElement; title: string; archon: string; blurb: string }[] = [
  {
    id: 'Mondstadt',
    el: 'Anemo',
    title: 'Cidade da Liberdade',
    archon: 'Barbatos · Arconte Anemo',
    blurb: 'Terra de bardos, vinhedos e Cavaleiros de Favonius. Daqui saem os suportes mais versáteis do jogo, como Bennett e Fischl.',
  },
  {
    id: 'Liyue',
    el: 'Geo',
    title: 'Porto dos Contratos',
    archon: 'Morax · Arconte Geo',
    blurb: 'O maior porto comercial de Teyvat. Berço de Zhongli, Yelan e da dupla Xiangling/Xingqiu que sustenta times Nacionais até hoje.',
  },
  {
    id: 'Inazuma',
    el: 'Electro',
    title: 'Nação da Eternidade',
    archon: 'Beelzebul · Arconte Electro',
    blurb: 'Arquipélago sob o Shogunato. Raiden, Kazuha e Kuki Shinobu definem baterias, agrupamento e Hiperflorescer.',
  },
  {
    id: 'Sumeru',
    el: 'Dendro',
    title: 'Nação da Sabedoria',
    archon: 'Buer · Arconte Dendro',
    blurb: 'Florestas e desertos da Akademiya. Nahida abriu as reações Dendro e continua a melhor aplicadora fora de campo.',
  },
  {
    id: 'Fontaine',
    el: 'Hydro',
    title: 'Nação da Justiça',
    archon: 'Focalors · Arconte Hydro',
    blurb: 'Cidade dos tribunais, da Ópera Epiclese e da alta gastronomia. Furina, Neuvillette, Escoffier, Clorinde, Navia e Chevreuse dominam HP, Congelamento e Sobrecarga.',
  },
  {
    id: 'Natlan',
    el: 'Pyro',
    title: 'Nação da Guerra',
    archon: 'Mavuika · Arconte Pyro',
    blurb: 'Seis tribos, Espírito da Noite e mobilidade explosiva. Mavuika, Xilonen, Citlali, Varesa e Iansan formam os núcleos mais explosivos do jogo.',
  },
  {
    id: 'Snezhnaya',
    el: 'Cryo',
    title: 'Gelo Eterno e Nod-Krai',
    archon: 'Tsaritsa · Fronteira Lunar',
    blurb: 'Domínio dos Fatui, das fendas abissais e da Lua Nova de Nod-Krai. Arlecchino, Skirk, Columbina, Flins e Ineffa comandam Contrato de Vida, Congelamento e Reações Lunares.',
  },
]

const elStyle = (e: GiElement) => ({ '--el': ELEMENTS[e].color, '--el-soft': ELEMENTS[e].soft }) as CSSProperties
const byRarityName = (a: GiCharacter, b: GiCharacter) => b.rarity - a.rarity || a.name.localeCompare(b.name)
const ORDERED_CHARACTERS = [...CHARACTERS].sort(byRarityName)
const CHARS_BY_NATION = Object.fromEntries(REGIONS.map((r) => [r, ORDERED_CHARACTERS.filter((c) => c.region === r)])) as Record<GiRegion, GiCharacter[]>
/** Ordem do palco: nação por nação, como a página oficial de Personagens. */
const STAGE_ORDER = NATIONS.flatMap((n) => CHARS_BY_NATION[n.id])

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

  const rootRef = useRef<HTMLDivElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const topRef = useRef<HTMLElement>(null)
  useReveal(mainRef, pathKey, { skip: '.gi-stage, .gi-stage *, .gi-pagehead, .gi-pagehead *, .gi-profile, .gi-profile *' })
  useTuckHeader(topRef, '.gi-mnav')
  useHeadOffset(rootRef, topRef)
  const [boot, skipBoot] = useBoot('gi:boot', 2250)

  return (
    <div className="gi" data-view={tab} ref={rootRef}>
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
          <a className="gi-brand" href={href(GAME)} aria-label="Genshin Impact: início">
            <img className="gi-brand-emblem" src={uiAssetOf('emblem')} alt="" width={34} height={24} decoding="async" />
            <span className="gi-brand-text">
              <b>Genshin</b>
              <small>Impact</small>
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

      <BackToTop className="gi-totop" />

      <footer className="gi-foot">
        <div className="gi-foot-in">
          <span className="gi-foot-crest" aria-hidden>
            <i className="gi-crest-line" />
            <i className="gi-crest-gem" />
            <img src={uiAssetOf('emblem')} alt="" width={36} height={26} loading="lazy" decoding="async" />
            <i className="gi-crest-gem" />
            <i className="gi-crest-line is-r" />
          </span>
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
  return <img className={className} src={uiAssetOf('primogem')} alt="" width={18} height={18} decoding="async" aria-hidden />
}

/** Ícones oficiais dos 7 Elementos de Teyvat (public/genshin/elements/*.webp). */
function ElementSigil({ element, size = 16 }: { element: GiElement; size?: number }) {
  return (
    <img
      className="gi-sigil"
      src={elIconOf(element)}
      alt=""
      width={size}
      height={size}
      decoding="async"
      aria-hidden
      style={{ width: size, height: size }}
    />
  )
}

/** Ícone oficial da classe de arma (Espada, Espadão, Lança, Arco, Catalisador). */
function WeaponTypeIcon({ weapon, size = 15 }: { weapon: GiWeaponType; size?: number }) {
  return (
    <img
      className="gi-wtype-ico"
      src={wpTypeIconOf(weapon)}
      alt=""
      width={size}
      height={size}
      decoding="async"
      aria-hidden
      style={{ width: size, height: size }}
    />
  )
}

/** Filete dourado de Celestia (filete · losango · brasão oficial · losango · filete) que separa títulos, como no site oficial. */
function CelestiaCrest({ className = 'gi-crest' }: { className?: string }) {
  return (
    <span className={className} aria-hidden>
      <i className="gi-crest-line" />
      <i className="gi-crest-gem" />
      <img className="gi-crest-emblem" src={uiAssetOf('emblem')} alt="" width={40} height={29} decoding="async" />
      <i className="gi-crest-gem" />
      <i className="gi-crest-line is-r" />
    </span>
  )
}

/**
 * Tela de abertura inspirada no site e carregamento oficial de Genshin Impact:
 * brasão oficial de Celestia, astrolábio rotativo e os 7 ícones elementais oficiais acendendo em sequência.
 */
function GenshinBoot({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="gi-boot" aria-hidden onClick={onSkip}>
      <div className="gi-boot-ring" />
      <div className="gi-boot-ring is-inner" />
      <div className="gi-boot-in">
        <div className="gi-boot-crest-row">
          <img className="gi-boot-emblem" src={uiAssetOf('emblem')} alt="" width={116} height={82} />
        </div>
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

/** Partículas do elemento ativo (chamas, bolhas, folhas, faíscas, flocos, cristais ou correntes de vento). */
const MOTES = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 43 + 7) % 100,
  s: 4 + ((i * 7) % 6),
  d: 9 + ((i * 5) % 9),
  delay: -((i * 1.7) % 14),
  drift: ((i % 5) - 2) * 14,
}))

/** Estrelas fixas do firmamento de Celestia. */
const SKY_STARS = Array.from({ length: 34 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 5) % 72,
  s: 1 + (i % 3),
  delay: -((i * 0.9) % 6),
}))

/** Firmamento noturno de Celestia: nuvens em camadas, raios de luz, astrolábio, estrelas, meteoros de Desejo e partículas elementais. */
function CelestiaSky({ element }: { element: GiElement }) {
  return (
    <span className="gi-sky" aria-hidden data-el={element}>
      <span className="gi-sky-rays" />
      <svg className="gi-astrolabe" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="186" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" opacity="0.45" />
        <circle cx="200" cy="200" r="154" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
        <circle cx="200" cy="200" r="118" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" opacity="0.3" />
        <polygon points="200,24 236,164 376,200 236,236 200,376 164,236 24,200 164,164" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.28" />
        <polygon points="200,66 294,106 334,200 294,294 200,334 106,294 66,200 106,106" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.22" />
      </svg>
      {SKY_STARS.map((s, i) => (
        <i
          key={`s${i}`}
          className="gi-sky-star"
          style={{ left: `${s.x}%`, top: `${s.y}%`, '--s': `${s.s}px`, animationDelay: `${s.delay}s` } as CSSProperties}
        />
      ))}
      <span className="gi-wish-comet is-a" />
      <span className="gi-wish-comet is-b" />
      <span className="gi-cloud is-1" />
      <span className="gi-cloud is-2" />
      <span className="gi-cloud is-3" />
      <span className="gi-motes">
        {MOTES.map((m, i) => (
          <i
            key={i}
            style={
              { left: `${m.x}%`, '--s': `${m.s}px`, '--d': `${m.d}s`, '--dx': `${m.drift}px`, animationDelay: `${m.delay}s` } as CSSProperties
            }
          />
        ))}
      </span>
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
      <ElementSigil element={element} size={14} />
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

/* ------------------------------------------------------------------ início: palco de Celestia */

function Overview() {
  const [spotSlug, setSpotSlug] = useState<string>('furina')
  const [atlas, setAtlas] = useState<GiRegion>('Natlan')
  const spot = CHARACTER_BY_SLUG[spotSlug] ?? CHARACTER_BY_SLUG.furina

  const showOnStage = (slug: string) => {
    setSpotSlug(slug)
    scrollToTop()
  }

  return (
    <>
      <CharacterStage spot={spot} onPick={setSpotSlug} />

      <Section
        id="gi-atlas"
        title="As Sete Nações de Teyvat"
        intro="Cada nação venera um Arconte e concede Visões do seu elemento. Abra um estandarte para ver os personagens de lá e levá-los ao palco."
      >
        <ul className="gi-atlas">
          {NATIONS.map((n) => {
            const open = atlas === n.id
            const members = CHARS_BY_NATION[n.id]
            const cover = members.find((m) => CUTOUT_SLUGS.has(m.slug)) ?? members[0]
            return (
              <li key={n.id} className={open ? 'is-open' : undefined} style={{ ...elStyle(n.el), ...nationStyle(n.id) }}>
                {/* o estandarte é a paisagem da nação; aberto, o primeiro personagem de lá aparece recortado à direita */}
                {cover && open && <img key={cover.slug} className={`gi-atlas-cover ${portraitKind(cover.slug)}`} src={portraitOf(cover.slug)} alt="" loading="lazy" decoding="async" />}
                <button type="button" className="gi-atlas-tab" aria-expanded={open} onClick={() => setAtlas(n.id)}>
                  <ElementSigil element={n.el} size={26} />
                  <span className="gi-atlas-name">{n.id}</span>
                  <small>{members.length}</small>
                </button>
                <div className="gi-atlas-body" hidden={!open}>
                  <p className="gi-atlas-kicker">
                    {n.archon}
                  </p>
                  <h3>
                    {n.id} <span>{n.title}</span>
                  </h3>
                  <p>{n.blurb}</p>
                  <div className="gi-atlas-chars">
                    {members.map((m) => (
                      <button key={m.slug} type="button" onClick={() => showOnStage(m.slug)} title={`Levar ${m.name} ao palco`}>
                        <Avatar c={m} size={42} />
                        <span>
                          <b>{m.name}</b>
                          <small>
                            {m.rarity}★ · {m.element}
                          </small>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </Section>

      <VisionWheel />

      <Section
        id="gi-guides-home"
        title="Manual do Aventureiro"
        intro={`Os ${GUIDES.length} sistemas essenciais de Teyvat com calculadoras interativas, vitrines de equipamentos, equipes clicáveis e tabelas práticas.`}
      >
        <GuideGrid />
      </Section>
    </>
  )
}

/** Divide a frase em duas linhas de tamanho parecido, como as falas em degrau do site ("Wind, / hear me!"). */
const splitInTwo = (text: string) => {
  const words = text.split(' ')
  if (words.length < 2) return [text]
  const halves = (i: number) => [words.slice(0, i).join(' '), words.slice(i).join(' ')]
  const gap = (i: number) => Math.abs(halves(i)[0].length - halves(i)[1].length)
  let best = 1
  for (let i = 2; i < words.length; i++) if (gap(i) < gap(best)) best = i
  return halves(best)
}

/**
 * Palco de personagens inspirado em genshin.hoyoverse.com/character: céu de Celestia tingido pela Visão ativa,
 * nações à esquerda, splash ao centro com clarão de Desejo na troca e carrossel de retratos em losango embaixo.
 */
function CharacterStage({ spot, onPick }: { spot: GiCharacter; onPick: (slug: string) => void }) {
  const stageRef = useRef<HTMLElement>(null)
  const nationsRef = useRef<HTMLUListElement>(null)
  usePointerTilt(stageRef)
  const nation = NATIONS.find((n) => n.id === spot.region) ?? NATIONS[0]
  const members = CHARS_BY_NATION[spot.region]
  const idx = STAGE_ORDER.indexOf(spot)
  const step = (d: number) => onPick(STAGE_ORDER[(idx + d + STAGE_ORDER.length) % STAGE_ORDER.length].slug)

  useEffect(() => {
    const list = nationsRef.current
    if (!list || list.scrollWidth <= list.clientWidth) return
    const active = list.querySelector<HTMLElement>('button[aria-pressed="true"]')
    if (!active) return
    const target = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2
    list.scrollTo({ left: Math.max(0, target), behavior: 'smooth' })
  }, [spot.region])

  return (
    <section
      className="gi-stage gi-bleed"
      ref={stageRef}
      style={{ ...elStyle(spot.element), ...nationStyle(spot.region), '--gi-el': ELEMENTS[spot.element].color } as CSSProperties}
      aria-labelledby="gi-stage-title"
    >
      {/* paisagem da nação, como a página oficial de Personagens (troca com um esmaecer ao mudar de nação) */}
      <span key={`land-${spot.region}`} className="gi-stage-land" aria-hidden />
      <CelestiaSky element={spot.element} />

      <div className="gi-stage-crown">
        <CelestiaCrest />
        <h1 id="gi-stage-title">Genshin Impact</h1>
        <p>Crônicas de Teyvat · guia em português de personagens, builds, times e sistemas</p>
      </div>

      <div className="gi-stage-grid">
        <nav className="gi-nations" aria-label="Nações de Teyvat">
          <p className="gi-nations-title">Nações</p>
          <ul ref={nationsRef}>
            {NATIONS.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  aria-pressed={n.id === spot.region}
                  style={elStyle(n.el)}
                  onClick={() => onPick(CHARS_BY_NATION[n.id][0].slug)}
                >
                  <ElementSigil element={n.el} size={20} />
                  <span>{n.id}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="gi-stage-art">
          <img key={`wm-${spot.element}`} className="gi-stage-watermark" src={elIconOf(spot.element)} alt="" width={260} height={260} aria-hidden />
          <span key={`halo-${spot.slug}`} className="gi-stage-halo" aria-hidden />
          <img key={spot.slug} className={`gi-stage-portrait ${portraitKind(spot.slug)}`} src={portraitOf(spot.slug)} alt="" decoding="async" fetchPriority="high" aria-hidden />
          <span key={`wish-${spot.slug}`} className="gi-wish-burst" aria-hidden>
            <i />
          </span>
        </div>

        <div key={`info-${spot.slug}`} className="gi-stage-info">
          <p className="gi-stage-nation">
            <ElementSigil element={nation.el} size={16} />
            {nation.id} · {nation.title}
          </p>
          <span className="gi-stage-rule" aria-hidden />
          <h2 className="gi-stage-name">{spot.name}</h2>
          <div className="gi-stage-tags">
            <Stars n={spot.rarity} />
            <span className="gi-stage-vision">
              <ElementSigil element={spot.element} size={16} />
              Visão {spot.element}
            </span>
            <span className="gi-stage-vision">
              <WeaponTypeIcon weapon={spot.weapon} size={15} />
              {spot.weapon}
            </span>
          </div>
          <div className="gi-stage-intro">
            <dl className="gi-stage-facts">
              <div>
                <dt>Constelação</dt>
                <dd>{spot.constellationName}</dd>
              </div>
              <div>
                <dt>Função</dt>
                <dd>{ROLES[spot.role].short}</dd>
              </div>
              <div>
                <dt>Recarga</dt>
                <dd>{spot.erTarget.split(/[(;]/)[0].trim()}</dd>
              </div>
            </dl>
            <p className="gi-stage-verdict">{formatGiRich(spot.verdict)}</p>
          </div>
          {/* o título do personagem na caixa de fala entre colchetes, como a frase do personagem no site oficial */}
          <p className="gi-stage-ep">
            {splitInTwo(spot.epithet).map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </p>
          <div className="gi-stage-cta">
            <a className="gi-btn primary" href={href(GAME, 'personagens', spot.slug)}>
              Abrir ficha de {spot.name.split(' ')[0]}
            </a>
            <a className="gi-btn ghost" href={href(GAME, 'times')}>
              Simular time
            </a>
          </div>
        </div>
      </div>

      <div className="gi-stage-car">
        <button type="button" className="gi-car-arrow" onClick={() => step(-1)} aria-label="Personagem anterior">
          ‹
        </button>
        <ul className="gi-car-list" aria-label={`Personagens de ${nation.id}`}>
          {members.map((m) => (
            <li key={m.slug}>
              <button
                type="button"
                className={`gi-car-item r${m.rarity}`}
                style={elStyle(m.element)}
                aria-pressed={m.slug === spot.slug}
                aria-label={`Destacar ${m.name}`}
                title={`${m.name} (${m.element})`}
                onClick={() => onPick(m.slug)}
              >
                <span className="gi-car-diamond">
                  <img src={avatarOf(m.slug)} alt="" width={64} height={64} decoding="async" />
                </span>
                <span className="gi-car-name" aria-hidden>
                  {m.name.split(' ')[0]}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="gi-car-arrow" onClick={() => step(1)} aria-label="Próximo personagem">
          ›
        </button>
        <p className="gi-car-count" aria-live="polite">
          {String(idx + 1).padStart(2, '0')} <span>/ {String(STAGE_ORDER.length).padStart(2, '0')}</span>
        </p>
      </div>

      <dl className="gi-stage-stats" aria-label="Resumo da seção">
        <div>
          <dt>Personagens</dt>
          <dd>{CHARACTERS.length}</dd>
        </div>
        <div>
          <dt>Artefatos e Armas</dt>
          <dd>{Object.keys(ARTIFACTS).length + Object.keys(WEAPONS).length}</dd>
        </div>
        <div>
          <dt>Guias de Sistemas</dt>
          <dd>{GUIDES.length}</dd>
        </div>
      </dl>
    </section>
  )
}

const WHEEL_R = 41 // raio (em % da roda) onde ficam os 7 selos
const wheelPoint = (i: number) => {
  const a = ((i * 360) / ELEMENT_ORDER.length - 90) * (Math.PI / 180)
  return { x: 50 + WHEEL_R * Math.cos(a), y: 50 + WHEEL_R * Math.sin(a) }
}

/** Roda das Sete Visões: selos oficiais em círculo com linhas de reação até os elementos parceiros. */
function VisionWheel() {
  const [selectedEl, setSelectedEl] = useState<GiElement>('Hydro')
  const info = ELEMENTS[selectedEl]
  const elMembers = useMemo(() => ORDERED_CHARACTERS.filter((c) => c.element === selectedEl), [selectedEl])
  const elReactions = useMemo(
    () => REACTIONS.filter((r) => r.elements.includes(selectedEl) || (selectedEl === 'Anemo' && r.id === 'redemoinho') || (selectedEl === 'Geo' && r.id === 'cristalizacao')),
    [selectedEl],
  )
  const partners = useMemo(() => {
    if (selectedEl === 'Anemo' || selectedEl === 'Geo') return new Set<GiElement>(['Pyro', 'Hydro', 'Electro', 'Cryo'])
    return new Set<GiElement>(elReactions.flatMap((r) => r.elements).filter((e) => e !== selectedEl))
  }, [selectedEl, elReactions])
  const selIdx = ELEMENT_ORDER.indexOf(selectedEl)
  const from = wheelPoint(selIdx)

  return (
    <Section
      id="gi-elements"
      title="Roda das Sete Visões"
      intro={
        <>
          Toque em uma Visão: as linhas acendem até os elementos com que ela reage. Ao lado, Ressonância, personagens e reações.{' '}
          <a href={href(GAME, 'guias', 'reacoes-elementais')}>Ler guia completo de Reações e ICD →</a>
        </>
      }
    >
      <div className="gi-vision" style={elStyle(selectedEl)}>
        <div className="gi-wheel">
          <svg className="gi-wheel-svg" viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="47" className="gi-wheel-ring is-outer" />
            <circle cx="50" cy="50" r={WHEEL_R} className="gi-wheel-ring" />
            <circle cx="50" cy="50" r="24" className="gi-wheel-ring is-inner" />
            {ELEMENT_ORDER.map((el, i) => {
              if (!partners.has(el)) return null
              const to = wheelPoint(i)
              return (
                <line
                  key={`${selectedEl}-${el}`}
                  className="gi-wheel-link"
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  style={{ '--link': ELEMENTS[el].color } as CSSProperties}
                />
              )
            })}
          </svg>
          <div className="gi-wheel-core" key={selectedEl}>
            <ElementSigil element={selectedEl} size={64} />
            <b>{selectedEl}</b>
            <small>{info.label}</small>
          </div>
          <div role="tablist" aria-label="Escolher elemento" className="gi-wheel-nodes">
            {ELEMENT_ORDER.map((el, i) => {
              const p = wheelPoint(i)
              return (
                <button
                  key={el}
                  type="button"
                  role="tab"
                  aria-selected={selectedEl === el}
                  className={`gi-wheel-node${partners.has(el) ? ' is-partner' : ''}`}
                  style={{ ...elStyle(el), left: `${p.x}%`, top: `${p.y}%` }}
                  onClick={() => setSelectedEl(el)}
                  title={el}
                >
                  <ElementSigil element={el} size={30} />
                  <span>{el}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="gi-vision-panel" role="tabpanel" key={selectedEl}>
          <p className="gi-vision-kicker">{info.archonTitle}</p>
          <h3>
            {selectedEl} <small>· {info.label}</small>
          </h3>
          <p className="gi-vision-sum">{info.summary}</p>
          <div className="gi-el-resonance">
            <b>Ressonância · {info.resonanceName}</b>
            <p>{info.resonanceEffect}</p>
          </div>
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
          <h4>Reações com {selectedEl}</h4>
          <ul className="gi-el-reacts">
            {elReactions.map((r) => (
              <li key={r.id}>
                <div className="gi-el-react-top">
                  <span className="gi-el-react-els" aria-hidden>
                    {r.elements.map((e) => (
                      <ElementSigil key={e} element={e} size={15} />
                    ))}
                  </span>
                  <b>{r.name}</b>
                  <span className="gi-cat-pill">{r.category}</span>
                </div>
                <p>{r.effect}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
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

function PageHead({ kicker, title, lead }: { kicker: string; title: string; lead: ReactNode }) {
  return (
    <header className="gi-pagehead">
      <CelestiaCrest className="gi-crest is-head" />
      <p className="gi-kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="gi-lead">{lead}</p>
    </header>
  )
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
  const activeCount = [f.el, f.weapon, f.role, f.region, f.rarity].filter((v) => v !== null).length
  const [drawer, setDrawer] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLParagraphElement>(null)
  useSlashFocus(searchRef)
  useResultsReturn(gridRef, barRef, JSON.stringify(f))

  return (
    <>
      <PageHead
        kicker="Arquivo de Desejos"
        title="Personagens de Genshin Impact"
        lead={`Todos os ${CHARACTERS.length} personagens de Teyvat, de Mondstadt a Natlan e Snezhnaya — abra qualquer carta para consultar atributos de nível 90, metas de Recarga de Energia, artefatos, armas, rotação passo a passo e o mapa de constelações.`}
      />

      <div className="gi-filters" role="group" aria-label="Filtrar personagens" ref={barRef} data-open={drawer ? 'on' : 'off'}>
        <div className="gi-filters-head">
          <label className="gi-search-field">
            <span aria-hidden>⌕</span>
            <input
              ref={searchRef}
              className="gi-input"
              type="search"
              placeholder="Nome, elemento, região, arma ou papel…"
              value={f.q}
              onChange={(e) => setF({ ...f, q: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && f.q) setF({ ...f, q: '' })
              }}
              aria-label="Buscar personagem de Genshin Impact"
              enterKeyHint="search"
            />
            <kbd className="gi-kbd" aria-hidden>
              /
            </kbd>
          </label>
          <button
            type="button"
            className="gi-filters-toggle"
            aria-expanded={drawer}
            aria-controls="gi-filters-body"
            onClick={() => setDrawer((v) => !v)}
          >
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden>
              <path d="M3 5h14M6 10h8M8.5 15h3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Filtros
            {activeCount > 0 && <b className="gi-filters-badge">{activeCount}</b>}
          </button>
        </div>

        <div className="gi-filters-body" id="gi-filters-body">
          <div className="gi-filters-inner">

        <div className="gi-vision-filter" role="group" aria-label="Elemento">
          <button type="button" className="gi-vf-all" aria-pressed={f.el === null} onClick={() => setF({ ...f, el: null })}>
            Todas as Visões
          </button>
          {ELEMENT_ORDER.map((el) => (
            <button
              key={el}
              type="button"
              className="gi-vf-el"
              style={elStyle(el)}
              aria-pressed={f.el === el}
              aria-label={el}
              title={el}
              onClick={() => setF({ ...f, el: f.el === el ? null : el })}
            >
              <ElementSigil element={el} size={24} />
            </button>
          ))}
        </div>

        <div className="gi-weapon-filter" role="group" aria-label="Arma">
          {WEAPON_TYPES.map((w) => (
            <button key={w} type="button" aria-pressed={f.weapon === w} onClick={() => setF({ ...f, weapon: f.weapon === w ? null : w })}>
              <WeaponTypeIcon weapon={w} size={18} />
              <span>{w}</span>
            </button>
          ))}
        </div>

        <FilterPills
          label="Papel"
          value={f.role}
          options={(Object.keys(ROLES) as GiRole[]).map((r) => [r, ROLES[r].short])}
          onChange={(role) => setF({ ...f, role })}
        />
        <FilterPills
          label="Nação"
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
            <button type="button" className="gi-filters-done" onClick={() => setDrawer(false)}>
              Ver {list.length} {list.length === 1 ? 'personagem' : 'personagens'}
            </button>
          </div>
        </div>
      </div>

      <p className="gi-count" aria-live="polite" ref={gridRef}>
        {list.length} {list.length === 1 ? 'personagem' : 'personagens'}
        {hasFilter && (
          <button type="button" className="gi-clear" onClick={() => setF(EMPTY_FILTER)}>
            Limpar filtros
          </button>
        )}
      </p>

      {list.length ? (
        <ul className="gi-wish-grid">
          {list.map((c) => (
            <li key={c.slug}>
              <a className={`gi-wish-card r${c.rarity}`} href={href(GAME, 'personagens', c.slug)} style={elStyle(c.element)}>
                <span className="gi-wish-frame">
                  <img
                    src={cardOf(c.slug)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={GI_CARD_POS[c.slug] ? { objectPosition: GI_CARD_POS[c.slug] } : undefined}
                  />
                  <span className="gi-wish-el" aria-hidden>
                    <ElementSigil element={c.element} size={22} />
                  </span>
                  <span className="gi-wish-wt" aria-hidden>
                    <WeaponTypeIcon weapon={c.weapon} size={16} />
                  </span>
                  <span className="gi-wish-sheen" aria-hidden />
                </span>
                <span className="gi-wish-plate">
                  <Stars n={c.rarity} />
                  <b>{c.name}</b>
                  <i>{c.epithet}</i>
                  <small>
                    {c.region} · {ROLES[c.role].short}
                  </small>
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

const PROFILE_TABS = [
  { id: 'gi-sec-stats', label: 'Atributos' },
  { id: 'gi-sec-play', label: 'Rotação' },
  { id: 'gi-sec-skills', label: 'Talentos' },
  { id: 'gi-sec-build', label: 'Armas e Artefatos' },
  { id: 'gi-sec-team', label: 'Equipe' },
  { id: 'gi-sec-const', label: 'Constelação' },
  { id: 'gi-sec-about', label: 'Perfil' },
] as const
const PROFILE_SECTION_IDS = PROFILE_TABS.map((t) => t.id)

/** Posições (em uma tela 600×260) das seis estrelas do mapa de Constelação. */
const CONST_POINTS = [
  { x: 52, y: 196 },
  { x: 146, y: 112 },
  { x: 250, y: 160 },
  { x: 344, y: 68 },
  { x: 452, y: 128 },
  { x: 548, y: 52 },
]

function CharacterPage({ c }: { c: GiCharacter }) {
  const idx = ORDERED_CHARACTERS.indexOf(c)
  const prev = ORDERED_CHARACTERS[(idx - 1 + ORDERED_CHARACTERS.length) % ORDERED_CHARACTERS.length]
  const next = ORDERED_CHARACTERS[(idx + 1) % ORDERED_CHARACTERS.length]
  const profileRef = useRef<HTMLElement>(null)
  usePointerTilt(profileRef)
  const nation = NATIONS.find((n) => n.id === c.region)
  const marksRef = useRef<HTMLElement>(null)
  const activeSec = useScrollSpy(PROFILE_SECTION_IDS, marksRef)
  useActiveStrip(marksRef, activeSec)
  useArrowNav(href(GAME, 'personagens', prev.slug), href(GAME, 'personagens', next.slug))

  return (
    <article className="gi-char" style={elStyle(c.element)}>
      <header className="gi-profile gi-bleed" ref={profileRef} style={nationStyle(c.region)}>
        <span className="gi-stage-land" aria-hidden />
        <CelestiaSky element={c.element} />
        <div className="gi-profile-in">
          <nav className="gi-crumbs" aria-label="Caminho">
            <a href={href(GAME, 'personagens')}>Personagens</a>
            <span aria-hidden>✦</span>
            <span aria-current="page">{c.name}</span>
          </nav>

          <div className="gi-profile-art" aria-hidden>
            <span className="gi-profile-halo" />
            <img className="gi-profile-watermark" src={elIconOf(c.element)} alt="" width={240} height={240} />
            <img className={`gi-profile-portrait ${portraitKind(c.slug)}`} src={portraitOf(c.slug)} alt="" decoding="async" fetchPriority="high" />
          </div>

          <div className="gi-profile-tablet">
            <p className="gi-profile-kicker">
              {nation && <ElementSigil element={nation.el} size={15} />}
              {c.region} · Constelação {c.constellationName}
            </p>
            <span className="gi-stage-rule" aria-hidden />
            <h1>{c.name}</h1>
            <p className="gi-profile-ep">{c.epithet}</p>
            <div className="gi-profile-tags">
              <Stars n={c.rarity} />
              <ElementBadge element={c.element} />
              <span className="gi-tag-pill">
                <WeaponTypeIcon weapon={c.weapon} size={14} />
                {c.weapon}
              </span>
              <span className="gi-tag-pill">{c.role}</span>
            </div>

            <dl className="gi-attr-list">
              <div>
                <dt>Vida Máx. (Nv. 90)</dt>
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
                <dt>Bônus de Ascensão</dt>
                <dd>{c.stats.ascension}</dd>
              </div>
              <div>
                <dt>Custo do Supremo</dt>
                <dd>{c.energyCost === 0 ? 'Espírito de Luta' : `${c.energyCost} Energia`}</dd>
              </div>
            </dl>
            <p className="gi-verdict">{formatGiRich(c.verdict)}</p>
          </div>
        </div>
      </header>

      <nav className="gi-bookmarks" aria-label="Seções da ficha" ref={marksRef}>
        <span className="gi-bookmarks-ind" aria-hidden />
        {PROFILE_TABS.map((t) => (
          <a
            key={t.id}
            href={href(GAME, 'personagens', c.slug)}
            data-target={t.id}
            aria-current={activeSec === t.id ? 'location' : undefined}
            onClick={(e) => jumpToSection(e, t.id, marksRef.current)}
          >
            <i aria-hidden>✦</i>
            {t.label}
          </a>
        ))}
      </nav>

      <ProfileSection id="gi-sec-stats" title="Atributos de Artefato e Recarga" intro={`Meta recomendada de Recarga de Energia: ${c.erTarget}.`}>
        <div className="gi-mainstats">
          <div>
            <span>Areia do Tempo</span>
            <b>{c.mainStats.sands}</b>
          </div>
          <div>
            <span>Cálice de Eonothem</span>
            <b>{c.mainStats.goblet}</b>
          </div>
          <div>
            <span>Tiara do Logos</span>
            <b>{c.mainStats.circlet}</b>
          </div>
          <div className="is-wide">
            <span>Prioridade de Substats</span>
            <b>{c.mainStats.substats}</b>
          </div>
        </div>
      </ProfileSection>

      <ProfileSection id="gi-sec-play" title="Como jogar e rotação" intro={formatGiRich(c.howTo)}>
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
      </ProfileSection>

      <ProfileSection id="gi-sec-skills" title="Talentos e Passivas">
        <ul className="gi-skills">
          {c.skills.map((s) => (
            <li key={s.name}>
              <span className="gi-skill-kind">{SKILL_KINDS[s.kind]}</span>
              <h3>{s.name}</h3>
              <p>{formatGiRich(s.text)}</p>
            </li>
          ))}
        </ul>
      </ProfileSection>

      <ProfileSection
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
              Armas recomendadas{' '}
              <span>
                <WeaponTypeIcon weapon={c.weapon} size={13} />
                {c.weapon}
              </span>
            </h3>
            <ul>
              {c.weaponPicks.map((p: GiGearPick) => {
                const info = WEAPONS[p.name as keyof typeof WEAPONS] as GiWeaponInfo | undefined
                return (
                  <li key={p.name} className={p.best ? 'is-best' : undefined}>
                    <div className="gi-gear-top">
                      {info && (
                        <span className={`gi-item-thumb r${info.rarity}`} aria-hidden>
                          <img src={weaponIconOf(info.icon)} alt="" width={44} height={44} loading="lazy" decoding="async" />
                        </span>
                      )}
                      <div className="gi-gear-meta">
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
                      </div>
                    </div>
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
                    <div className="gi-gear-top">
                      {info && (
                        <span className="gi-item-thumb r5" aria-hidden>
                          <img src={artifactIconOf(info.icon)} alt="" width={44} height={44} loading="lazy" decoding="async" />
                        </span>
                      )}
                      <div className="gi-gear-meta">
                        <div className="gi-gear-head">
                          <b>{p.name}</b>
                          {p.best ? <em className="is-best">Melhor escolha</em> : <em>Alternativa</em>}
                        </div>
                        {info && (
                          <p className="gi-gear-spec">
                            <b>2p:</b> {info.twoPiece}. <b>4p:</b> {info.fourPiece}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="gi-gear-why">{formatGiRich(p.why)}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </ProfileSection>

      <ProfileSection id="gi-sec-team" title="Sinergias e Equipe">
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
      </ProfileSection>

      <ProfileSection id="gi-sec-const" title={`Constelação · ${c.constellationName}`} intro="Toque nas estrelas: cada cópia do personagem acende a próxima, de C1 a C6.">
        <ConstellationMap c={c} />
      </ProfileSection>

      <ProfileSection id="gi-sec-about" title="Sobre o personagem">
        <p className="gi-about">{formatGiRich(c.about)}</p>
      </ProfileSection>

      <nav className="gi-pager" aria-label="Outros personagens">
        <a href={href(GAME, 'personagens', prev.slug)}>
          <Avatar c={prev} size={44} />
          <span>
            <small>
              Anterior <kbd className="gi-kbd" aria-hidden>←</kbd>
            </small>
            <b>{prev.name}</b>
          </span>
        </a>
        <a href={href(GAME, 'personagens', next.slug)}>
          <span>
            <small>
              Próximo <kbd className="gi-kbd" aria-hidden>→</kbd>
            </small>
            <b>{next.name}</b>
          </span>
          <Avatar c={next} size={44} />
        </a>
      </nav>
    </article>
  )
}

/** Seção da ficha com âncora própria (os marcadores pulam direto para ela). */
function ProfileSection({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="gi-section gi-psec" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="gi-h2">
        <PrimogemMark className="gi-h2-star" />
        <span>{title}</span>
      </h2>
      {intro && <p className="gi-intro">{intro}</p>}
      {children}
    </section>
  )
}

/** Mapa estelar da Constelação: linha dourada desenhada entre as 6 estrelas; as anteriores à escolhida ficam acesas. */
function ConstellationMap({ c }: { c: GiCharacter }) {
  const [active, setActive] = useState(0)
  const [name, text] = c.constellations[active] ?? ['', '']
  const d = CONST_POINTS.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ')
  const lit = CONST_POINTS.slice(0, active + 1)
    .map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`)
    .join(' ')

  return (
    <div className="gi-constmap">
      <div className="gi-constmap-sky">
        <svg viewBox="0 0 600 260" preserveAspectRatio="none" aria-hidden>
          <path className="gi-constmap-path" d={d} pathLength={1} />
          {active > 0 && <path key={active} className="gi-constmap-lit" d={lit} pathLength={1} />}
        </svg>
        {CONST_POINTS.map((p, i) => (
          <button
            key={i}
            type="button"
            className={`gi-star-node${i <= active ? ' is-lit' : ''}`}
            style={{ left: `${(p.x / 600) * 100}%`, top: `${(p.y / 260) * 100}%`, '--i': i } as CSSProperties}
            aria-pressed={i === active}
            aria-label={`C${i + 1}: ${c.constellations[i]?.[0] ?? ''}`}
            onClick={() => setActive(i)}
          >
            <i aria-hidden />
            <span>C{i + 1}</span>
          </button>
        ))}
        <img className="gi-constmap-emblem" src={elIconOf(c.element)} alt="" width={120} height={120} aria-hidden />
      </div>
      <div className="gi-constmap-detail" key={active} aria-live="polite">
        <span className="gi-const-n">C{active + 1}</span>
        <div>
          <b>{name}</b>
          <p>{formatGiRich(text)}</p>
        </div>
      </div>
      <details className="gi-const-all">
        <summary>Ver as seis constelações em lista</summary>
        <ol className="gi-consts">
          {c.constellations.map(([n, t], i) => (
            <li key={n}>
              <span className="gi-const-n" aria-hidden>
                C{i + 1}
              </span>
              <div>
                <b>{n}</b>
                <p>{formatGiRich(t)}</p>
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
  const [wRarity, setWRarity] = useState<4 | 5 | null>(null)
  const [q, setQ] = useState(() => takePrefillSearch('#/genshin/equipamentos') ?? '')

  const term = normSearch(q)

  const artifactRows = useMemo(() => {
    if (tab === 'weapons' || wType || wRarity === 4) return []
    return Object.entries(ARTIFACTS).filter(([name, info]) => {
      if (!term) return true
      const users = USERS_BY_ARTIFACT.get(name) ?? []
      return (
        normSearch(`${name} ${info.twoPiece} ${info.fourPiece} ${info.domain}`).includes(term) ||
        users.some((u) => normSearch(u.name).includes(term))
      )
    })
  }, [tab, wType, wRarity, term])

  const weaponRows = useMemo(() => {
    if (tab === 'artifacts') return []
    return Object.entries(WEAPONS).filter(([name, info]) => {
      if (wType && info.type !== wType) return false
      if (wRarity && info.rarity !== wRarity) return false
      if (!term) return true
      const users = USERS_BY_WEAPON.get(name) ?? []
      return (
        normSearch(`${name} ${info.type} ${info.substat} ${info.passive}`).includes(term) ||
        users.some((u) => normSearch(u.name).includes(term))
      )
    })
  }, [tab, wType, wRarity, term])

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
                  if (id === 'artifacts') {
                    setWType(null)
                    setWRarity(null)
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {tab !== 'artifacts' && (
          <>
            <FilterPills label="Classe de arma" value={wType} options={WEAPON_TYPES.map((w) => [w, w])} onChange={setWType} />
            <FilterPills
              label="Raridade"
              value={wRarity}
              options={[
                [5, '5★ Assinaturas'],
                [4, '4★ e Gratuitas'],
              ]}
              onChange={setWRarity}
            />
          </>
        )}
      </div>

      <p className="gi-count" aria-live="polite">
        {total} {total === 1 ? 'item' : 'itens'}
        {(tab !== 'all' || wType || wRarity || q.trim()) && (
          <button
            type="button"
            className="gi-clear"
            onClick={() => {
              setTab('all')
              setWType(null)
              setWRarity(null)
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
                  <div className="gi-eq-top">
                    <span className="gi-item-thumb r5" aria-hidden>
                      <img src={artifactIconOf(info.icon)} alt="" width={48} height={48} loading="lazy" decoding="async" />
                    </span>
                    <div className="gi-eq-head">
                      <b>{name}</b>
                      <span className="gi-cat-pill">Artefato 4p</span>
                    </div>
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
                        <a key={u.slug} className="gi-eq-user" href={href(GAME, 'personagens', u.slug)}>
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

      {weaponRows.length > 0 && (
        <Section id="gi-cat-wep" title={`Armas (${weaponRows.length})`}>
          <ul className="gi-eq-grid">
            {weaponRows.map(([name, info]) => {
              const users = USERS_BY_WEAPON.get(name) ?? []
              return (
                <li key={name} className={`gi-eq-card r${info.rarity}`}>
                  <div className="gi-eq-top">
                    <span className={`gi-item-thumb r${info.rarity}`} aria-hidden>
                      <img src={weaponIconOf(info.icon)} alt="" width={48} height={48} loading="lazy" decoding="async" />
                    </span>
                    <div className="gi-eq-head">
                      <b>{name}</b>
                      <span className="gi-cat-pill">
                        <WeaponTypeIcon weapon={info.type} size={13} />
                        {info.rarity}★ · {info.type}
                      </span>
                    </div>
                  </div>
                  <p className="gi-eq-stat">
                    ATQ Base {info.baseAtk} · {info.substat}
                  </p>
                  <p className="gi-eq-line">{info.passive}</p>
                  {users.length > 0 && (
                    <div className="gi-eq-who">
                      <span>Recomendada para:</span>
                      {users.map((u) => (
                        <a key={u.slug} className="gi-eq-user" href={href(GAME, 'personagens', u.slug)}>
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

      {total === 0 && <p className="gi-empty">Nenhum conjunto de artefatos ou arma encontrado para esse filtro.</p>}
    </>
  )
}

/* ------------------------------------------------------------------ planejador de times e reações */

const GI_PRESETS: { label: string; slots: (string | null)[] }[] = [
  { label: 'Mavuika Fusão (Natlan)', slots: ['mavuika', 'citlali', 'xilonen', 'bennett'] },
  { label: 'Skirk Congelamento (-55% RES)', slots: ['skirk', 'escoffier', 'furina', 'yelan'] },
  { label: 'Flins Carga Lunar (Nod-Krai)', slots: ['flins', 'ineffa', 'columbina', 'kazuha'] },
  { label: 'Varesa Imersivo Sobrecarga', slots: ['varesa', 'iansan', 'chevreuse', 'mavuika'] },
  { label: 'Neuvillette Soberano', slots: ['neuvillette', 'furina', 'kazuha', 'xilonen'] },
  { label: 'Superflorescimento (Nahida)', slots: ['nahida', 'xingqiu', 'yelan', 'kuki-shinobu'] },
  { label: 'Clorinde Intensificar', slots: ['clorinde', 'nahida', 'fischl', 'xilonen'] },
  { label: 'Navia Artilharia Geo', slots: ['navia', 'xilonen', 'furina', 'bennett'] },
]

const GI_PLANNER_KEY = 'gi:team-planner'

function saveAndOpenGiTeam(teamSlots: string[]) {
  try {
    const padded = [teamSlots[0] ?? null, teamSlots[1] ?? null, teamSlots[2] ?? null, teamSlots[3] ?? null]
    sessionStorage.setItem(GI_PLANNER_KEY, JSON.stringify(padded))
  } catch {
    /* sem armazenamento */
  }
  window.location.hash = href(GAME, 'times')
}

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

function GiPickerModal({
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
  const [el, setEl] = useState<GiElement | null>(null)
  const [role, setRole] = useState<GiRole | null>(null)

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
        (!role || c.role === role) &&
        (!term || normSearch(`${c.name} ${c.element} ${c.weapon} ${c.region} ${ROLES[c.role].short}`).includes(term)),
    )
  }, [q, el, role])

  return (
    <div className="gi-modal-backdrop" role="dialog" aria-modal="true" aria-label={`Escolher personagem para o Espaço ${slotIdx + 1}`} onClick={onClose}>
      <div className="gi-modal" onClick={(e) => e.stopPropagation()}>
        <div className="gi-modal-head">
          <div>
            <small>Mesa de Estratégia · Espaço {slotIdx + 1}</small>
            <h3>Selecionar Personagem ({filtered.length})</h3>
          </div>
          <button type="button" className="gi-tp-rm" onClick={onClose} aria-label="Fechar seletor">
            ✕
          </button>
        </div>

        <div className="gi-modal-filters">
          <input
            className="gi-input"
            type="search"
            placeholder="Buscar por nome, elemento, nação ou função…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoFocus
          />
          <div className="gi-pills">
            <button type="button" aria-pressed={el === null} onClick={() => setEl(null)}>
              Todas
            </button>
            {ELEMENT_ORDER.map((e) => (
              <button key={e} type="button" aria-pressed={el === e} onClick={() => setEl(el === e ? null : e)}>
                <ElementSigil element={e} size={14} />
                {e}
              </button>
            ))}
          </div>
          <div className="gi-pills">
            <button type="button" aria-pressed={role === null} onClick={() => setRole(null)}>
              Todos os papéis
            </button>
            {(Object.keys(ROLES) as GiRole[]).map((r) => (
              <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(role === r ? null : r)}>
                {ROLES[r].short}
              </button>
            ))}
          </div>
        </div>

        <ul className="gi-picker-grid">
          {filtered.map((c) => {
            const isCurrent = c.slug === currentSlug
            const inTeam = chosenSet.has(c.slug) && !isCurrent
            return (
              <li key={c.slug}>
                <button
                  type="button"
                  className={`gi-picker-card${isCurrent ? ' is-current' : ''}${inTeam ? ' is-swap' : ''}`}
                  style={elStyle(c.element)}
                  onClick={() => {
                    onPick(c.slug)
                    onClose()
                  }}
                >
                  <Avatar c={c} size={46} />
                  <span className="gi-picker-meta">
                    <b>{c.name}</b>
                    <small>
                      <ElementSigil element={c.element} size={13} /> {c.element} · {ROLES[c.role].short}
                    </small>
                    {isCurrent && <em className="gi-picker-tag">Selecionado</em>}
                    {inTeam && <em className="gi-picker-tag is-swap">Trocar posição</em>}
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

function TeamPlanner() {
  const [slots, setSlots] = useState<(string | null)[]>(loadGiPlanner)
  const [pickerSlot, setPickerSlot] = useState<number | null>(null)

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
        <h1>Simulador de Times, Reações Lunares e Rotações</h1>
        <p className="gi-lead">
          Monte seu quarteto para o Abismo Espiral e o Confronto Estígio: o analisador calcula Ressonâncias Elementais, Reações ativas (incluindo Carga Lunar), Presságio Lunar, restrições especiais (Escoffier/Skirk, Mavuika, Furina, Chevreuse) e sugere a ordem ideal de rotação!
        </p>
      </header>

      <div className="gi-presets" role="group" aria-label="Equipes prontas">
        <span className="gi-presets-label">Equipes de referência:</span>
        {GI_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="gi-preset-btn"
            aria-pressed={p.slots.every((slug, i) => slug === slots[i])}
            onClick={() => setSlots([...p.slots])}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          className="gi-clear"
          disabled={slots.every((slug) => !slug)}
          onClick={() => setSlots([null, null, null, null])}
        >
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
                <div className="gi-tp-char-wrap">
                  <a className="gi-tp-char" href={href(GAME, 'personagens', ch.slug)}>
                    <Avatar c={ch} size={54} />
                    <span>
                      <b>{ch.name}</b>
                      <small>
                        <ElementBadge element={ch.element} /> · {ROLES[ch.role].short}
                      </small>
                    </span>
                  </a>
                </div>
              ) : (
                <button type="button" className="gi-tp-empty-btn" onClick={() => setPickerSlot(idx)}>
                  + Escolher no elenco visual
                </button>
              )}

              <div className="gi-tp-controls">
                <button type="button" className="gi-picker-open" onClick={() => setPickerSlot(idx)}>
                  {ch ? 'Trocar com filtro visual' : 'Abrir galeria do elenco'}
                </button>
                <select
                  className="gi-select"
                  aria-label={`Personagem no espaço ${idx + 1}`}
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
        <GiPickerModal
          slotIdx={pickerSlot}
          currentSlug={slots[pickerSlot]}
          chosenSet={chosenSet}
          onPick={(slug) => setSlot(pickerSlot, slug)}
          onClose={() => setPickerSlot(null)}
        />
      )}

      {analysis.members.length > 0 && (
        <>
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

          {analysis.suggestedRotation.length >= 2 && (
            <Section
              id="gi-tp-rot"
              title="Ordem de Rotação Sugerida para este Quarteto"
              intro="Sequência gerada automaticamente respeitando duração de buffs, Snapshot, redução de Resistência e transferência de Histórias de Caçadores de Dragões (TTDS):"
            >
              <ol className="gi-rot-steps">
                {analysis.suggestedRotation.map((step, i) => (
                  <li key={step.who.slug} style={elStyle(step.who.element)}>
                    <span className="gi-step-n" aria-hidden>
                      {i + 1}
                    </span>
                    <Avatar c={step.who} size={44} />
                    <div className="gi-rot-copy">
                      <div className="gi-rot-head">
                        <b>{step.who.name}</b>
                        <span className="gi-cat-pill">{step.action}</span>
                      </div>
                      <p>{step.why}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Section>
          )}
        </>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ guias e calculadoras interativas */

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
          Os {GUIDES.length} pilares do jogo explicados em português com calculadoras interativas, vitrines de artefatos e armas e esquadrões clicáveis: Primeiros Passos e Rotina, Reações Lunares e ICD, Artefatos e Pó da Iluminação, Recarga de Energia, Arquétipos de Equipe, Confronto Estígio/Teatro e Economia de Resina.
        </p>
      </header>
      <GuideGrid />
    </>
  )
}

function renderGiRichNodes(tokens: ReturnType<typeof parseRichTokens>): ReactNode {
  return tokens.map((tok, i) => {
    if (tok.kind === 'link' && tok.href) {
      const charMatch = tok.href.match(/^#\/genshin\/personagens\/([a-z0-9-]+)$/)
      const ch = charMatch ? CHARACTER_BY_SLUG[charMatch[1]] : undefined
      if (ch) {
        return (
          <a key={i} className="gi-ref is-char" href={tok.href} style={elStyle(ch.element)}>
            <img src={avatarOf(ch.slug)} alt="" width={18} height={18} loading="lazy" decoding="async" />
            <span>{tok.value}</span>
          </a>
        )
      }
      return (
        <a key={i} className="gi-ref" href={tok.href}>
          {tok.value}
        </a>
      )
    }
    return tok.kind === 'strong' ? (
      <strong key={i}>{tok.children ? renderGiRichNodes(tok.children) : tok.value}</strong>
    ) : tok.kind === 'em' ? (
      <em key={i}>{tok.children ? renderGiRichNodes(tok.children) : tok.value}</em>
    ) : tok.kind === 'code' ? (
      <code key={i} className="gi-code">
        {tok.value}
      </code>
    ) : (
      tok.value
    )
  })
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

const GI_CRIT_BUFFS = [
  { id: 'none', label: 'Sem bônus oculto (+0%)', bonus: 0 },
  { id: 'codex', label: 'Códice de Obsidiana 4p (+40%)', bonus: 40 },
  { id: 'mh', label: 'Caçador das Sombras 4p (+36%)', bonus: 36 },
  { id: 'lunar', label: 'Noite da Revelação · Reluzir Cheio (+30%)', bonus: 30 },
  { id: 'clorinde', label: 'Clorinde Passiva A4 (+20%)', bonus: 20 },
  { id: 'cryo', label: 'Ressonância Cryo (+15%)', bonus: 15 },
] as const

function GiCritValueWidget() {
  const [pieceCr, setPieceCr] = useState(10.5)
  const [pieceCd, setPieceCd] = useState(21.0)
  const [menuCr, setMenuCr] = useState(58)
  const [buffId, setBuffId] = useState<string>('codex')

  const cv = pieceCr * 2 + pieceCd
  const activeBuff = GI_CRIT_BUFFS.find((b) => b.id === buffId) ?? GI_CRIT_BUFFS[0]
  const combatCr = menuCr + activeBuff.bonus
  const overcap = Math.max(0, combatCr - 100)
  const capMenu = 100 - activeBuff.bonus

  let tier = 'Peça inicial / funcional (< 20 CV)'
  if (cv >= 45) tier = 'Relíquia Lendária de Teto Absoluto (45+ CV!)'
  else if (cv >= 38) tier = 'Peça Endgame de Elite (38–44 CV)'
  else if (cv >= 30) tier = 'Ótima peça titular para Flor/Pluma e excelente para Areia/Cálice (30+ CV)'
  else if (cv >= 20) tier = 'Boa peça — muito forte em Areia, Cálice ou Tiara com ATQ%/Vida%/Recarga (20–29 CV)'

  return (
    <div className="gi-widget" aria-label="Calculadora de Valor Crítico e Teto de Taxa Crítica">
      <div className="gi-widget-head">
        <PrimogemMark className="gi-h2-star" />
        <div>
          <b>Calculadora de Valor Crítico (CV) e Teto em Combate</b>
          <small>Avalie substats de uma peça +20 e cheque se sua Taxa Crítica estoura 100% em luta</small>
        </div>
      </div>

      <div className="gi-widget-grid">
        <div className="gi-widget-controls">
          <label>
            <span>Taxa Crítica nos substats da peça: <b>{pieceCr.toFixed(1)}%</b></span>
            <input type="range" min={0} max={23.4} step={0.4} value={pieceCr} onChange={(e) => setPieceCr(Number(e.target.value))} />
          </label>
          <label>
            <span>Dano Crítico nos substats da peça: <b>{pieceCd.toFixed(1)}%</b></span>
            <input type="range" min={0} max={46.8} step={0.8} value={pieceCd} onChange={(e) => setPieceCd(Number(e.target.value))} />
          </label>
          <label>
            <span>Taxa Crítica total do personagem no menu: <b>{menuCr}%</b></span>
            <input type="range" min={15} max={100} step={1} value={menuCr} onChange={(e) => setMenuCr(Number(e.target.value))} />
          </label>
          <label>
            <span>Conjunto 4p / Passiva ativa em combate:</span>
            <select className="gi-select" value={buffId} onChange={(e) => setBuffId(e.target.value)}>
              {GI_CRIT_BUFFS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="gi-widget-results">
          <div className="gi-widget-kpis">
            <div>
              <span>Valor Crítico (2×Taxa + Dano)</span>
              <b>{cv.toFixed(1)} CV</b>
            </div>
            <div>
              <span>Teto Ideal no Menu</span>
              <b>{capMenu},0%</b>
            </div>
            <div className={overcap > 0 ? 'is-warn' : 'is-ok'}>
              <span>Taxa Real em Luta</span>
              <b>{Math.min(100, combatCr)}% {overcap > 0 ? `(+${overcap}% sobra!)` : '✓'}</b>
            </div>
          </div>
          <p className="gi-widget-note">{tier}</p>
          {overcap > 0 ? (
            <p className="gi-widget-alert is-warn">
              Você está desperdiçando <b>+{overcap}% de Taxa Crítica</b> acima de 100% (~{Math.ceil(overcap / 3.3)} rolls perdidos)! Troque por peças com mais Dano Crítico, ATQ%/Vida% ou Proficiência.
            </p>
          ) : (
            <p className="gi-widget-alert is-ok">
              Zero desperdício de Taxa Crítica! Você ainda pode subir até <b>+{capMenu - menuCr}%</b> no menu sem ultrapassar 100% em combate.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function GiEnergyWidget() {
  const [burstCost, setBurstCost] = useState(80)
  const [sameOn, setSameOn] = useState(4)
  const [sameOff, setSameOff] = useState(3)
  const [favProcs, setFavProcs] = useState(1)
  const [flatEnergy, setFlatEnergy] = useState(0)

  const baseEnergy = sameOn * 3.0 + sameOff * 1.8 + favProcs * 3 * 1.6 + 4.0 // +4.0 partículas de HP de inimigos médios
  const netCost = Math.max(10, burstCost - flatEnergy)
  const erAbyss = Math.max(100, Math.round((netCost / Math.max(1, baseEnergy)) * 100))
  const erStygian = Math.max(100, Math.round(((netCost * 1.18) / Math.max(1, baseEnergy)) * 100))

  return (
    <div className="gi-widget" aria-label="Calculadora de Recarga de Energia">
      <div className="gi-widget-head">
        <PrimogemMark className="gi-h2-star" />
        <div>
          <b>Simulador Prático de Recarga de Energia (ER%)</b>
          <small>Compare o requisito de Recarga para o Abismo Espiral vs largada com 0 Energia no Confronto Estígio</small>
        </div>
      </div>

      <div className="gi-widget-grid">
        <div className="gi-widget-controls">
          <div className="gi-pills">
            <span className="gi-widget-inline-lbl">Custo do Supremo:</span>
            {[30, 50, 60, 70, 80, 90].map((c) => (
              <button key={c} type="button" aria-pressed={burstCost === c} onClick={() => setBurstCost(c)}>
                {c}
              </button>
            ))}
          </div>
          <label>
            <span>Partículas do mesmo elemento pegas EM CAMPO: <b>{sameOn}</b></span>
            <input type="range" min={0} max={10} step={1} value={sameOn} onChange={(e) => setSameOn(Number(e.target.value))} />
          </label>
          <label>
            <span>Partículas do mesmo elemento FORA DE CAMPO: <b>{sameOff}</b></span>
            <input type="range" min={0} max={12} step={1} value={sameOff} onChange={(e) => setSameOff(Number(e.target.value))} />
          </label>
          <label>
            <span>Ativações de Armas de Favonius na rotação: <b>{favProcs}×</b></span>
            <input type="range" min={0} max={3} step={1} value={favProcs} onChange={(e) => setFavProcs(Number(e.target.value))} />
          </label>
          <div className="gi-pills">
            <span className="gi-widget-inline-lbl">Energia Plana (Arma/Passiva):</span>
            {[0, 12, 15, 18, 25].map((f) => (
              <button key={f} type="button" aria-pressed={flatEnergy === f} onClick={() => setFlatEnergy(f)}>
                +{f}
              </button>
            ))}
          </div>
        </div>

        <div className="gi-widget-results">
          <div className="gi-widget-kpis">
            <div>
              <span>Energia Base / Rotação</span>
              <b>{baseEnergy.toFixed(1)} pts</b>
            </div>
            <div className="is-ok">
              <span>Meta no Abismo Espiral</span>
              <b>~{erAbyss}% ER</b>
            </div>
            <div className="is-warn">
              <span>Confronto Estígio (0 Energia)</span>
              <b>~{erStygian}% ER</b>
            </div>
          </div>
          <p className="gi-widget-note">
            Dica: adicionar apenas <b>+1 arma de Favonius</b> na equipe ou capturar as partículas <b>em campo (Funneling)</b> costuma cortar de <b>20% a 35%</b> de Recarga necessária!
          </p>
        </div>
      </div>
    </div>
  )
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
          {b.widget === 'cv-calc' && <GiCritValueWidget />}
          {b.widget === 'er-calc' && <GiEnergyWidget />}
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
          {b.artifacts && b.artifacts.length > 0 && (
            <ul className="gi-guide-eq-grid" aria-label="Conjuntos de artefatos em destaque">
              {b.artifacts.map((aName) => {
                const info = ARTIFACTS[aName] as GiArtifactInfo | undefined
                if (!info) return null
                return (
                  <li key={aName} className="gi-eq-card">
                    <div className="gi-eq-top">
                      <span className="gi-item-thumb r5" aria-hidden>
                        <img src={artifactIconOf(info.icon)} alt="" width={46} height={46} loading="lazy" decoding="async" />
                      </span>
                      <div className="gi-eq-head">
                        <b>{aName}</b>
                        <span className="gi-cat-pill">{info.domain}</span>
                      </div>
                    </div>
                    <p className="gi-eq-line">
                      <b>2p:</b> {info.twoPiece}
                    </p>
                    <p className="gi-eq-line">
                      <b>4p:</b> {info.fourPiece}
                    </p>
                  </li>
                )
              })}
            </ul>
          )}
          {b.weapons && b.weapons.length > 0 && (
            <ul className="gi-guide-eq-grid" aria-label="Armas em destaque">
              {b.weapons.map((wName) => {
                const info = WEAPONS[wName] as GiWeaponInfo | undefined
                if (!info) return null
                return (
                  <li key={wName} className={`gi-eq-card r${info.rarity}`}>
                    <div className="gi-eq-top">
                      <span className={`gi-item-thumb r${info.rarity}`} aria-hidden>
                        <img src={weaponIconOf(info.icon)} alt="" width={46} height={46} loading="lazy" decoding="async" />
                      </span>
                      <div className="gi-eq-head">
                        <b>{wName}</b>
                        <span className="gi-cat-pill">
                          <WeaponTypeIcon weapon={info.type} size={13} /> {info.rarity}★ · ATQ {info.baseAtk}
                        </span>
                      </div>
                    </div>
                    <p className="gi-eq-stat">{info.substat}</p>
                    <p className="gi-eq-line">{info.passive}</p>
                  </li>
                )
              })}
            </ul>
          )}
          {b.teams && b.teams.length > 0 && (
            <ul className="gi-guide-teams" aria-label="Equipes prontas para abrir no Simulador">
              {b.teams.map((tm) => (
                <li key={tm.name} className="gi-guide-team">
                  <div className="gi-guide-team-head">
                    <b>{tm.name}</b>
                    <span className="gi-cat-pill">{tm.badge}</span>
                  </div>
                  <div className="gi-guide-team-roster">
                    {tm.slots.map((slug) => {
                      const ch = CHARACTER_BY_SLUG[slug]
                      if (!ch) return null
                      return (
                        <a key={slug} className="gi-guide-member" href={href(GAME, 'personagens', slug)} style={elStyle(ch.element)}>
                          <Avatar c={ch} size={42} />
                          <span>{ch.name.split(' ')[0]}</span>
                        </a>
                      )
                    })}
                  </div>
                  <p>{tm.note}</p>
                  <button type="button" className="gi-team-load-btn" onClick={() => saveAndOpenGiTeam(tm.slots)}>
                    Carregar quarteto no Simulador →
                  </button>
                </li>
              ))}
            </ul>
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
