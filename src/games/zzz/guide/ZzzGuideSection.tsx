import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { openGlobalSearch } from '../../../hub/GlobalSearch'
import { HelperMark } from '../../../hub/Home'
import { useBoot, useReveal, useTuckHeader } from '../../../hub/motion'
import { href } from '../../../hub/route'
import { GameSwitcher } from '../../../hub/GameSwitcher'
import { focusMainContent, normSearch, parseRichTokens, scrollToTop, setPrefillSearch, takePrefillSearch } from '../../../hub/text'
import { useStore } from '../../../state/store'
import { ATTRIBUTE_COLOR } from '../../../ui/format'
import { agentAccent, agentIcon, agentPortrait, discSetImage, elementIcon, rankIcon, signatureWengine, siteArt, specialtyIcon, wengineImage } from '../assets'
// tema do ZZZ: baixado só quando uma página do ZZZ abre
import '../../../zzz.css'
import '../../../hub/motion.css'
import './zg-motion.css'
import { AGENT_BY_KEY, AGENTS, ATTRIBUTE_LABELS, SPECIALTY_LABELS, WENGINE_BY_KEY, WENGINES } from '../data'
import guia from '../data/guiaV33.json'
import prydwen from '../data/prydwenBuilds.json'
import recommended from '../data/recommended.json'
import { MAIN_LABELS, SUB_LABELS } from '../discs'
import { SET_BY_KEY } from '../sets'
import type { AgentData, Attribute, Specialty, WengineData } from '../types'
import { AGENT_GUIDE_BY_KEY } from './agentGuides'
import { ZZZ_GUIDE_BY_SLUG, ZZZ_GUIDES, type ZzzGuide, type ZzzGuideCallout } from './guides'

const GAME = 'zzz'

interface PrydwenAgent {
  slug: string
  engines: { name: string; key: string; refine: number; perf: number }[]
  sets: { name: string; key: string; pcs: number; perf: number }[]
  twoPc: { name: string; key: string }[]
  builds: { label: string | null; mains: Record<string, string[][]>; subs: string[][] }[]
  targets: { stat: string; min: number; max: number | null; optional: boolean; cap: boolean }[]
}
const PRYDWEN = prydwen.agents as unknown as Record<string, PrydwenAgent>
const PRYDWEN_DATE = prydwen.meta.date
const TEAMS = (guia.agents as unknown as Record<string, { teams?: string[][] }>) ?? {}
const RECOMMENDED = recommended as unknown as Record<string, { sources?: { label: string; url: string }[] }>

/** endereço da ficha: a chave do agente em minúsculas (o roteador do hash trabalha em minúsculas) */
const slugOf = (a: AgentData) => a.key.toLowerCase()
const BY_SLUG: Record<string, AgentData> = Object.fromEntries(AGENTS.map((a) => [slugOf(a), a]))

const FACTIONS: Record<string, string> = {
  AngelsOfDelusion: 'Angels of Delusion',
  BelebogHeavyIndustries: 'Belobog Heavy Industries',
  CovenantOfDayat: 'Covenant of Dayat',
  CriminalInvestigationSpecialResponseTeam: 'Criminal Investigation Special Response Team',
  CunningHares: 'Cunning Hares',
  HollowSpecialOoperationsSection6: 'Hollow Special Operations Section 6',
  KrampusComplianceAuthority: 'Krampus Compliance Authority',
  Mockingbird: 'Mockingbird',
  NewEriduDefenseForce: 'New Eridu Defense Force',
  Phaethon: 'Phaethon',
  RoscaeliferExternalStrategyDepartment: 'Roscaelifer External Strategy Department',
  SonsOfCalydon: 'Sons of Calydon',
  SpookShack: 'Spook Shack',
  StarsOfLyra: 'Stars of Lyra',
  VictoriaHousekeepingCo: 'Victoria Housekeeping Co.',
  YunkuiSummit: 'Yunkui Summit',
}

const TARGET_LABELS: Record<string, string> = {
  atk: 'ATK',
  hp: 'HP',
  def: 'DEF',
  impact: 'Impacto',
  anomProf: 'Proficiência de Anomalia',
  anomMas: 'Maestria de Anomalia',
  enerRegen: 'Regen. Energia',
  crit_: 'Taxa Crítica',
  crit_dmg_: 'Dano Crítico',
  pen_: 'PEN Ratio',
}

const TWO_STAT_LABELS: Record<string, string> = {
  atk_: 'ATK',
  hp_: 'HP',
  def_: 'DEF',
  crit_: 'Taxa Crít.',
  crit_dmg_: 'Dano Crít.',
  pen_: 'PEN Ratio',
  anomProf: 'Prof. Anomalia',
  anomMas_: 'Maestria Anom.',
  enerRegen_: 'Regen. Energia',
  impact_: 'Impacto',
  dazeInc_: 'Daze',
  dmg_basic: 'Dano Básico',
  dmg_dash: 'Investida',
  dmg_aftershock: 'Pós-golpe',
  dmg_physical: 'Dano Físico',
  dmg_fire: 'Dano Fogo',
  dmg_ice: 'Dano Gelo',
  dmg_electric: 'Dano Elétrico',
  dmg_ether: 'Dano Etéreo',
  dmg_wind: 'Dano Vento',
}

const statLabel = (k: string) => MAIN_LABELS[k as keyof typeof MAIN_LABELS] ?? SUB_LABELS[k as keyof typeof SUB_LABELS] ?? TARGET_LABELS[k] ?? k
const fmtNum = (v: number, pct: boolean) =>
  pct ? `${Math.round(v * 1000) / 10}%` : Math.abs(v) > 0 && Math.abs(v) < 10 ? Number(v.toFixed(2)).toLocaleString('pt-BR') : Math.round(v).toLocaleString('pt-BR')
const attrStyle = (a: Attribute) => ({ '--attr': ATTRIBUTE_COLOR[a] ?? '#d4ff2a' }) as CSSProperties
const ORDERED_AGENTS = [...AGENTS].sort((a, b) => (a.rarity === b.rarity ? a.name.localeCompare(b.name) : a.rarity === 'S' ? -1 : 1))
const RARITY_ORDER: Record<WengineData['rarity'], number> = { S: 0, A: 1, B: 2 }
const ORDERED_WENGINES = [...WENGINES].sort((a, b) => RARITY_ORDER[a.rarity] - RARITY_ORDER[b.rarity] || a.name.localeCompare(b.name))
const pad = (n: number) => String(n).padStart(2, '0')

const SIGNATURE_OWNER: Record<string, AgentData> = (() => {
  const map: Record<string, AgentData> = {}
  for (const a of AGENTS) {
    const sig = signatureWengine(a.key)
    if (sig) map[sig] = a
  }
  return map
})()

const AGENTS_BY_WENGINE = (() => {
  const map = new Map<string, { agent: AgentData; perf: number; refine: number }[]>()
  for (const a of ORDERED_AGENTS) {
    const b = PRYDWEN[a.key]
    if (!b) continue
    const bestByKey = new Map<string, { perf: number; refine: number }>()
    for (const e of b.engines) {
      const prev = bestByKey.get(e.key)
      if (!prev || e.perf > prev.perf) bestByKey.set(e.key, { perf: e.perf, refine: e.refine })
    }
    for (const [key, info] of bestByKey) {
      const arr = map.get(key) ?? []
      arr.push({ agent: a, perf: info.perf, refine: info.refine })
      map.set(key, arr)
    }
  }
  for (const arr of map.values()) arr.sort((a, b) => b.perf - a.perf || a.agent.name.localeCompare(b.agent.name))
  return map
})()

const AGENTS_BY_SET = (() => {
  const map = new Map<string, AgentData[]>()
  for (const a of ORDERED_AGENTS) {
    const b = PRYDWEN[a.key]
    if (!b) continue
    const keys = new Set<string>([...b.sets.map((s) => s.key), ...b.twoPc.map((s) => s.key)])
    for (const k of keys) {
      const arr = map.get(k) ?? []
      arr.push(a)
      map.set(k, arr)
    }
  }
  return map
})()

function formatTwoPiece(setKey: string, two: Partial<Record<string, number>>): string {
  if (setKey === 'ProtoPunk') return 'Escudo criado +15% (defensivo)'
  const entries = Object.entries(two).filter((e): e is [string, number] => typeof e[1] === 'number' && e[1] !== 0)
  if (!entries.length) return 'Sem bônus de stat ofensivo no 2p'
  return entries
    .map(([k, v]) => {
      const label = TWO_STAT_LABELS[k] ?? statLabel(k)
      const val = k === 'anomProf' ? `+${Math.round(v)}` : `+${Math.round(v * 1000) / 10}%`
      return `${label} ${val}`
    })
    .join(' · ')
}

function renderRichNodes(tokens: ReturnType<typeof parseRichTokens>): ReactNode {
  return tokens.map((tok, i) =>
    tok.kind === 'link' && tok.href ? (
      <a key={i} className="zg-ref" href={tok.href}>
        {tok.value}
      </a>
    ) : tok.kind === 'strong' ? (
      <strong key={i}>{tok.children ? renderRichNodes(tok.children) : tok.value}</strong>
    ) : tok.kind === 'em' ? (
      <em key={i}>{tok.children ? renderRichNodes(tok.children) : tok.value}</em>
    ) : tok.kind === 'code' ? (
      <code key={i} className="zg-code">
        {tok.value}
      </code>
    ) : (
      tok.value
    ),
  )
}

function formatRichText(text: string): ReactNode {
  const tokens = parseRichTokens(text)
  if (tokens.length === 1 && tokens[0].kind === 'text') return text
  return renderRichNodes(tokens)
}

const CALLOUT_LABELS: Record<ZzzGuideCallout['kind'], string> = {
  tip: 'Dica prática',
  warn: 'Atenção · erro comum',
  example: 'Na prática',
}

type Tab = 'inicio' | 'agentes' | 'w-engines' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Visão geral', to: href(GAME) },
  { id: 'agentes', label: 'Agentes', to: href(GAME, 'agentes') },
  { id: 'w-engines', label: 'W-Engines', to: href(GAME, 'w-engines') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

const TOOLS = [
  { label: 'Avaliar builds', to: '#/avaliar', text: 'Puxe a conta pelo UID e veja a nota de PHAETHON a F de cada agente, com o maior ganho de cada disco.' },
  { label: 'Otimizar', to: '#/otimizar', text: 'Testa todas as combinações de discos do inventário e ranqueia as que dão mais dano no combo.' },
  { label: 'Discos', to: '#/discos', text: 'O inventário inteiro, com o potencial de cada disco para o agente que você escolher.' },
]

/** Página do jogo Zenless Zone Zero: as ferramentas do otimizador, guias do sistema e o guia de cada agente. */
export default function ZzzGuideSection({ path }: { path: string[] }) {
  const [first, second] = path
  let tab: Tab = 'inicio'
  let page: ReactNode
  let title = 'Zenless Zone Zero'
  if (!first) page = <Overview />
  else if (first === 'agentes' && !second) {
    tab = 'agentes'
    title = 'Agentes · Zenless Zone Zero'
    page = <AgentList />
  } else if (first === 'agentes' && Object.hasOwn(BY_SLUG, second)) {
    tab = 'agentes'
    title = `${BY_SLUG[second].name} · Zenless Zone Zero`
    page = <AgentPage key={second} a={BY_SLUG[second]} />
  } else if (first === 'w-engines' && !second) {
    tab = 'w-engines'
    title = 'W-Engines · Zenless Zone Zero'
    page = <WenginesCatalog />
  } else if (first === 'guias' && !second) {
    tab = 'guias'
    title = 'Guias · Zenless Zone Zero'
    page = <GuideList />
  } else if (first === 'guias' && Object.hasOwn(ZZZ_GUIDE_BY_SLUG, second)) {
    tab = 'guias'
    title = `${ZZZ_GUIDE_BY_SLUG[second].title} · Zenless Zone Zero`
    page = <GuidePage key={second} g={ZZZ_GUIDE_BY_SLUG[second]} />
  } else page = <NotFound />

  useEffect(() => {
    document.title = title
  }, [title])
  const pathKey = path.join('/')
  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelector('.zg .sp-tabs a[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [pathKey])
  const mainRef = useRef<HTMLElement>(null)
  const topRef = useRef<HTMLElement>(null)
  useReveal(mainRef, pathKey, { skip: '.sp-hero, .sp-hero *, .sp-head, .sp-head *, .sp-filters, .zg-roster-status, .zg-agent-head, .zg-agent-head *' })
  useTuckHeader(topRef, '.sp-tabs', 760)
  const [boot, skipBoot] = useBoot('zg:boot', 2000)

  return (
    <div className="hub zg">
      {boot && <ZzzBoot onSkip={skipBoot} />}
      <span className="hub-progress" aria-hidden />
      <span key={pathKey} className="hub-wipe" aria-hidden />
      <a
        className="hub-skip-link"
        href="#zg-main"
        onClick={(e) => {
          e.preventDefault()
          focusMainContent('zg-main')
        }}
      >
        Pular para o conteúdo
      </a>
      <header className="hub-top sp-top" ref={topRef}>
        <a className="hub-brand" href="#/" title="Voltar para a página inicial do Helper">
          <HelperMark />
          <span className="hub-wordmark">
            <b>Helper</b>
            <small>← todos os jogos</small>
          </span>
        </a>
        <GameSwitcher className="zg-switch" current="zzz" label="Jogos" />
        <a className="sp-logo zg-logo" href={href(GAME)}>
          {/* o "Z" do logo do jogo, do site oficial */}
          <img className="zg-logo-z" src={siteArt('logo-z')} alt="" width={229} height={244} decoding="async" /> Zenless Zone Zero
        </a>
        <nav className="sp-tabs" aria-label="Zenless Zone Zero">
          {TABS.map((t) => (
            <a key={t.id} href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
              {t.label}
            </a>
          ))}
          <a className="zg-tab-tool" href="#/avaliar">
            Otimizador ↗
          </a>
          <button type="button" className="zzz-search-trigger" onClick={openGlobalSearch} aria-label="Buscar no Helper (Ctrl+K)">
            ⌕ Buscar
          </button>
        </nav>
      </header>
      <main className="hub-main sp-main" id="zg-main" tabIndex={-1} ref={mainRef}>
        <div key={pathKey} className="hub-page">
          {page}
        </div>
      </main>
      <footer className="hub-foot">
        Builds recomendadas do{' '}
        <a href="https://www.prydwen.gg/zenless/characters" target="_blank" rel="noreferrer">
          Prydwen
        </a>{' '}
        (aba Build, lida em {PRYDWEN_DATE.split('-').reverse().join('/')}); times do guia v3.3 (Prydwen, Mobalytics, Icy Veins e Timesaver). Imagens via Enka.Network. Zenless Zone
        Zero é da HoYoverse; este é um projeto de fã, sem afiliação.
      </footer>
    </div>
  )
}

/* ------------------------------------------------------------------ peças comuns */

/**
 * Abertura na primeira visita da sessão, como a tela de carregamento do site oficial: "LOADING" gigante no fundo, o
 * Bangboo do jogo correndo (o sprite oficial) e a barra com o raio que vai de 0 a 100%. No fim a tela "liga" como uma
 * TV de tubo. Clicar pula.
 */
function ZzzBoot({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="zg-boot" aria-hidden onClick={onSkip}>
      <div className="zg-boot-in">
        <b className="zg-boot-word">Loading</b>
        <span className="zg-boot-bangboo" />
        <div className="zg-boot-bar">
          <i />
          <span className="zg-boot-bolt" />
        </div>
        <span className="zg-boot-pct" />
      </div>
    </div>
  )
}

function Icon({ src, alt, size = 18 }: { src: string | null; alt: string; size?: number }) {
  return src ? <img className="zg-ico" src={src} alt={alt} title={alt} width={size} height={size} loading="lazy" decoding="async" /> : null
}

const GUIDE_ACCENT: Record<string, string> = {
  Básico: '#d4ff2a',
  Equipamentos: '#38e4ff',
  Cálculo: '#ff4da6',
  Times: '#ff9933',
  Sistemas: '#c084ff',
  Ferramentas: '#d4ff2a',
}

function AgentCard({ a }: { a: AgentData }) {
  return (
    <a
      className="sp-card zg-card"
      href={href(GAME, 'agentes', slugOf(a))}
      style={{ '--attr': ATTRIBUTE_COLOR[a.attribute] ?? '#d4ff2a', '--agent': agentAccent(a.key) } as CSSProperties}
    >
      <span className="zg-avatar">
        <img src={agentIcon(a.key) ?? ''} alt="" width={64} height={64} loading="lazy" decoding="async" />
      </span>
      <span className="sp-card-text">
        <b>{a.name}</b>
        <small>{FACTIONS[a.faction] ?? a.faction}</small>
        <span className="sp-card-tags">
          <span className="sp-chip sp-attr">
            <Icon src={elementIcon(a.attribute)} alt="" size={14} />
            {ATTRIBUTE_LABELS[a.attribute]}
          </span>
          <span className="sp-chip">
            <Icon src={specialtyIcon(a.specialty)} alt="" size={14} />
            {SPECIALTY_LABELS[a.specialty]}
          </span>
        </span>
      </span>
      <Icon src={rankIcon(a.rarity)} alt={`Rank ${a.rarity}`} size={30} />
    </a>
  )
}

/**
 * Ajuste fino de enquadramento (object-position, escala e deslocamento horizontal) nos cartazes full-art quando
 * asas, guarda-chuvas ou armas largas deslocam ou diminuem o rosto do agente no recorte padrão (50% 4%).
 */
const AGENT_POSTER_FRAME: Record<string, { pos?: string; scale?: number; tx?: string }> = {
  Remielle: { pos: '50% 3%', scale: 1.4 },
  Pyrois: { pos: '54% 10%', scale: 1.4 },
  Yuzuha: { pos: '50% 24%', scale: 1.18 },
  Vivian: { pos: '50% 24%', scale: 1.18 },
  Claret: { pos: '50% 5%', scale: 1.24, tx: '-14%' },
  Ellen: { pos: '50% 3%', scale: 1.2, tx: '-4%' },
  Yanagi: { pos: '50% 4%', scale: 1.14, tx: '13%' },
  Sigrid: { pos: '50% 4%', scale: 1.12, tx: '9%' },
  Phoenix: { pos: '50% 5%', scale: 1.16, tx: '6%' },
  NangongYu: { pos: '62% 10%', scale: 1.16, tx: '-5%' },
  Corin: { pos: '50% 2%', scale: 1.15 },
  Lucy: { pos: '50% 2%', scale: 1.15 },
  Rina: { pos: '42% 4%', scale: 1.14, tx: '4%' },
  Velina: { pos: '44% 6%', scale: 1.14, tx: '4%' },
  Harumasa: { pos: '54% 5%', scale: 1.12 },
  Promeia: { pos: '50% 2%', scale: 1.06 },
  Yixuan: { pos: '46% 5%', scale: 1.14 },
  Miyabi: { pos: '46% 7%', scale: 1.12 },
  Lycaon: { pos: '58% 4%', scale: 1.12, tx: '-4%' },
  Nicole: { pos: '56% 5%', scale: 1.06, tx: '-4%' },
  Anby: { pos: '56% 5%', scale: 1.08, tx: '-4%' },
  Banyue: { pos: '50% 9%', scale: 1.08 },
  AstraYao: { pos: '54% 5%', scale: 1.08 },
  Caesar: { pos: '56% 5%', scale: 1.08 },
  Cissia: { pos: '56% 5%', scale: 1.1 },
}

/** Cartaz completo dos agentes em destaque na visão geral e no catálogo: arte recortada sobre retícula, marca d'água e placa urbana. */
function FeaturedAgentCard({ a }: { a: AgentData }) {
  const portrait = agentPortrait(a.key)
  const frame = AGENT_POSTER_FRAME[a.key]
  return (
    <a
      className="zg-poster"
      href={href(GAME, 'agentes', slugOf(a))}
      style={
        {
          '--attr': ATTRIBUTE_COLOR[a.attribute] ?? '#d4ff2a',
          '--agent': agentAccent(a.key),
          ...(frame?.pos ? { '--art-pos': frame.pos } : {}),
          ...(frame?.scale ? { '--art-scale': frame.scale } : {}),
          ...(frame?.tx ? { '--art-tx': frame.tx } : {}),
        } as CSSProperties
      }
    >
      <span className="zg-poster-stage" aria-hidden>
        <span className="zg-poster-wm">{a.name}</span>
        {portrait ? (
          <img className="zg-poster-img" src={portrait} alt="" loading="lazy" decoding="async" />
        ) : (
          <img className="zg-poster-img is-icon" src={agentIcon(a.key) ?? ''} alt="" loading="lazy" decoding="async" />
        )}
        <span className="zg-poster-hud">
          <span className="zg-poster-rank">
            <Icon src={rankIcon(a.rarity)} alt={`Rank ${a.rarity}`} size={30} />
          </span>
          <span className="zg-poster-icons">
            <Icon src={elementIcon(a.attribute)} alt="" size={16} />
            <Icon src={specialtyIcon(a.specialty)} alt="" size={16} />
          </span>
        </span>
      </span>
      <span className="zg-poster-plate">
        <b>{a.name}</b>
        <small>{FACTIONS[a.faction] ?? a.faction}</small>
        <span className="sp-card-tags">
          <span className="sp-chip sp-attr">
            <Icon src={elementIcon(a.attribute)} alt="" size={13} />
            {ATTRIBUTE_LABELS[a.attribute]}
          </span>
          <span className="sp-chip">
            <Icon src={specialtyIcon(a.specialty)} alt="" size={13} />
            {SPECIALTY_LABELS[a.specialty]}
          </span>
        </span>
      </span>
    </a>
  )
}

/** Guias do sistema no estilo de fitas VHS da Random Play: lombada numerada na cor da categoria e janela de carretéis. */
function GuideCards() {
  return (
    <ul className="sp-guides zg-tapes">
      {ZZZ_GUIDES.map((g, i) => (
        <li key={g.slug} style={{ '--tape': GUIDE_ACCENT[g.tag] ?? '#d4ff2a' } as CSSProperties}>
          <a href={href(GAME, 'guias', g.slug)}>
            <span className="zg-tape-spine" aria-hidden>
              <span className="zg-tape-kind">VHS</span>
              <strong>{pad(i + 1)}</strong>
              <span className="zg-tape-bars" />
            </span>
            <span className="zg-tape-body">
              <span className="zg-guide-meta">
                <span className="zg-tape-tag">{g.tag}</span>
                <span className="zg-guide-min">{g.minutes} min</span>
                <span className="zg-tape-reels" aria-hidden />
              </span>
              <b>{g.title}</b>
              <small>{g.lead}</small>
              <span className="zg-tape-foot">
                <span className="zg-tape-code">TAPE #{pad(i + 1)} // RANDOM PLAY</span>
                <em>PLAY ▶ Ler guia</em>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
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

/* ------------------------------------------------------------------ visão geral */

function Overview() {
  const featured = ['Miyabi', 'Ellen', 'Jane', 'Yixuan', 'Vivian', 'Trigger'].map((k) => AGENT_BY_KEY[k]).filter(Boolean)
  const counts = (Object.keys(ATTRIBUTE_LABELS) as Attribute[]).map((at) => [at, AGENTS.filter((a) => a.attribute === at).length] as const)
  return (
    <>
      <section className="sp-hero zg-hero">
        <div>
          <p className="hub-kicker">Guia e otimizador</p>
          <h1>Zenless Zone Zero</h1>
          <p>
            Como jogar e montar cada um dos {AGENTS.length} agentes (W-Engines, discos, substats, metas de stat, rotação e times), {ZZZ_GUIDES.length} guias em português e as
            ferramentas que calculam a melhor build do seu inventário.
          </p>
          <div className="sp-cta">
            <a className="sp-btn primary" href="#/avaliar">
              Abrir o otimizador
            </a>
            <a className="sp-btn" href={href(GAME, 'agentes')}>
              Ver os agentes
            </a>
            <a className="sp-btn" href={href(GAME, 'w-engines')}>
              Catálogo de W-Engines
            </a>
            <a className="sp-btn" href={href(GAME, 'guias')}>
              Guias do jogo
            </a>
          </div>
        </div>
        {/* pôster do jogo: a Miyabi grande (a mesma arte nítida do banner da página inicial), o "Z" do logo oficial como
            adesivo e a fita de advertência no canto */}
        <div className="zg-hero-art" aria-hidden>
          <img className="zg-hero-main" src={`${import.meta.env?.BASE_URL ?? '/'}home/banner-zzz.webp`} alt="" width={1094} height={1100} decoding="async" fetchPriority="high" />
          <img className="zg-hero-z" src={siteArt('logo-z')} alt="" width={229} height={244} decoding="async" />
          <span className="zg-hero-tape" />
        </div>
      </section>

      <section className="sp-block" aria-labelledby="zg-tools">
        <div className="sp-block-head">
          <h2 id="zg-tools">Ferramentas</h2>
        </div>
        <ul className="sp-guides zg-tools">
          {TOOLS.map((t) => (
            <li key={t.to}>
              <a href={t.to}>
                <span className="sp-chip">Otimizador</span>
                <b>{t.label}</b>
                <small>{t.text}</small>
                <em>Abrir →</em>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sp-block" aria-labelledby="zg-sys-guides">
        <div className="sp-block-head">
          <h2 id="zg-sys-guides">Guias do sistema</h2>
          <a href={href(GAME, 'guias')}>Todos os {ZZZ_GUIDES.length} guias →</a>
        </div>
        <GuideCards />
      </section>

      <section className="sp-block" aria-labelledby="zg-featured">
        <div className="sp-block-head">
          <h2 id="zg-featured">Agentes em destaque</h2>
          <a href={href(GAME, 'agentes')}>Todos os {AGENTS.length} agentes →</a>
        </div>
        <ul className="zg-featured">
          {featured.map((a) => (
            <li key={a.key}>
              <FeaturedAgentCard a={a} />
            </li>
          ))}
        </ul>
      </section>

      <section className="sp-block" aria-labelledby="zg-attrs">
        <div className="sp-block-head">
          <h2 id="zg-attrs">Agentes por atributo</h2>
        </div>
        <ul className="zg-attr-row">
          {counts.map(([at, n]) => (
            <li key={at} style={attrStyle(at)}>
              <a
                href={href(GAME, 'agentes')}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) sessionSet('zg:attr', at)
                }}
              >
                <span className="zg-attr-top">
                  <span className="zg-attr-emblem" aria-hidden>
                    <Icon src={elementIcon(at)} alt="" size={24} />
                  </span>
                  <span className="zg-attr-count">
                    <strong>{pad(n)}</strong>
                    <span>{n === 1 ? 'agente' : 'agentes'}</span>
                  </span>
                </span>
                <span className="zg-attr-foot">
                  <b>{ATTRIBUTE_LABELS[at]}</b>
                  <i aria-hidden>↗</i>
                </span>
                <span className="zg-attr-wm" aria-hidden>
                  <Icon src={elementIcon(at)} alt="" size={76} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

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

function jumpTo(e: MouseEvent, id: string) {
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

/* ------------------------------------------------------------------ guias do sistema */

function GuideList() {
  return (
    <>
      <PageHead kicker="Zenless Zone Zero" title={`Guias (${ZZZ_GUIDES.length})`}>
        <p>
          Especialidades e combate, Drive Discs e os 30 conjuntos, fórmula completa de Dano/Anomalia/Ruptura/Disorder, montagem de times e Bangboos, W-Engines/Mindscapes e como
          extrair o máximo do otimizador.
        </p>
      </PageHead>
      <GuideCards />
    </>
  )
}

function GuidePage({ g }: { g: ZzzGuide }) {
  const idx = ZZZ_GUIDES.indexOf(g)
  const prev = ZZZ_GUIDES[(idx - 1 + ZZZ_GUIDES.length) % ZZZ_GUIDES.length]
  const next = ZZZ_GUIDES[(idx + 1) % ZZZ_GUIDES.length]
  const [setQuery, setSetQuery] = useState(() => (g.slug === 'discos-e-sets' ? (takePrefillSearch('#/zzz/guias/discos-e-sets') ?? '') : ''))
  const [expandedSets, setExpandedSets] = useState<Set<string>>(() => new Set())
  const hasSets = g.sections.some((s) => s.sets && s.sets.length > 0)
  const normSetQ = normSearch(setQuery)

  const filteredSections = useMemo(
    () =>
      g.sections.map((s) => {
        if (!s.sets) return { section: s, filteredSets: undefined as string[] | undefined }
        const filteredSets = s.sets.filter((key) => {
          if (!normSetQ) return true
          const set = SET_BY_KEY[key]
          if (!set) return false
          const users = AGENTS_BY_SET.get(key) ?? []
          const hay = normSearch(`${set.name} ${set.fourSummary} ${formatTwoPiece(key, set.two)}`)
          return hay.includes(normSetQ) || users.some((u) => normSearch(u.name).includes(normSetQ))
        })
        return { section: s, filteredSets }
      }),
    [g.sections, normSetQ],
  )

  const totalMatchingSets = hasSets ? filteredSections.reduce((sum, x) => sum + (x.filteredSets?.length ?? 0), 0) : 0

  const toggleExpandSet = (key: string) => {
    setExpandedSets((prevSet) => {
      const nextSet = new Set(prevSet)
      if (nextSet.has(key)) nextSet.delete(key)
      else nextSet.add(key)
      return nextSet
    })
  }

  return (
    <article className="sp-char zg-guide-page">
      <nav className="sp-crumbs" aria-label="Caminho">
        <a href={href(GAME)}>Zenless Zone Zero</a> / <a href={href(GAME, 'guias')}>Guias</a> / <span>{g.title}</span>
      </nav>
      <PageHead kicker={`Guia ${pad(idx + 1)} de ${pad(ZZZ_GUIDES.length)} · ${g.tag} · ~${g.minutes} min de leitura`} title={g.title}>
        <p>{g.lead}</p>
      </PageHead>

      {g.highlights.length > 0 && (
        <ul className="zg-highlights" aria-label="Números-chave deste guia">
          {g.highlights.map((h) => (
            <li key={h.label}>
              <b>{h.value}</b>
              <span>{h.label}</span>
              {h.note && <small>{h.note}</small>}
            </li>
          ))}
        </ul>
      )}

      {g.sections.length > 1 && (
        <nav className="guide-toc" aria-label="Neste guia">
          <span className="guide-toc-title">Neste guia</span>
          {g.sections.map((s, i) => (
            <a key={s.title} href={`#/zzz/guias/${g.slug}`} onClick={(e) => jumpTo(e, `zg-sec-${i}`)}>
              {pad(i + 1)} · {s.title}
            </a>
          ))}
        </nav>
      )}

      {hasSets && (
        <div className="sp-filters" role="group" aria-label="Filtrar catálogo de sets">
          <div className="sp-filter">
            <span>Filtrar sets</span>
            <div>
              <input
                className="zg-search"
                type="search"
                placeholder="Buscar set, bônus ou nome de agente…"
                value={setQuery}
                onChange={(e) => setSetQuery(e.target.value)}
                aria-label="Filtrar sets de Drive Discs"
              />
              {normSetQ && (
                <button type="button" className="linkish" style={{ marginLeft: 10 }} onClick={() => setSetQuery('')}>
                  Limpar
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {hasSets && normSetQ && totalMatchingSets === 0 && (
        <p className="sp-empty" role="status">
          Nenhum set encontrado para “{setQuery.trim()}”.{' '}
          <button type="button" className="linkish" onClick={() => setSetQuery('')}>
            Limpar busca
          </button>
        </p>
      )}

      {filteredSections.map(({ section: s, filteredSets }, i) => {
        if (normSetQ && s.sets && (!filteredSets || !filteredSets.length)) return null
        return (
          <section key={s.title} id={`zg-sec-${i}`} className="sp-sec zg-guide-sec">
            <h2>{s.title}</h2>
            {s.body.map((p) => (
              <p key={p.slice(0, 48)}>{formatRichText(p)}</p>
            ))}
            {s.steps && s.steps.length > 0 && (
              <ol className="zg-steps">
                {s.steps.map((st, si) => (
                  <li key={st.title}>
                    <span className="zg-step-n" aria-hidden>
                      {pad(si + 1)}
                    </span>
                    <div>
                      <b>{st.title}</b>
                      <p>{formatRichText(st.text)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            {s.list && (
              <ul className="zg-guide-list">
                {s.list.map((li) => (
                  <li key={li.slice(0, 48)}>{formatRichText(li)}</li>
                ))}
              </ul>
            )}
            {s.table && (
              <div className="zg-table-wrap">
                <table className="zg-guide-table">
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
                              {formatRichText(cell)}
                            </th>
                          ) : (
                            <td key={j}>{formatRichText(cell)}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {s.table.caption && <p className="zg-table-cap">{formatRichText(s.table.caption)}</p>}
              </div>
            )}
            {s.compare && (
              <div className="zg-compare" aria-label={s.compare.title ?? 'Comparação'}>
                {s.compare.title && <h3 className="zg-compare-title">{s.compare.title}</h3>}
                <div className="zg-compare-grid">
                  {[s.compare.left, s.compare.right].map((side, ci) => (
                    <div key={side.label} className={`zg-compare-col ${ci === 1 ? 'is-alt' : ''}`}>
                      <div className="zg-compare-head">
                        <b>{side.label}</b>
                        {side.badge && <span className="sp-chip">{side.badge}</span>}
                      </div>
                      <ul>
                        {side.points.map((pt) => (
                          <li key={pt.slice(0, 48)}>{formatRichText(pt)}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {s.compare.verdict && (
                  <p className="zg-compare-verdict">
                    <span>Veredito prático:</span> {formatRichText(s.compare.verdict)}
                  </p>
                )}
              </div>
            )}
            {s.callouts &&
              s.callouts.map((c) => (
                <aside key={c.title} className={`zg-callout is-${c.kind}`} aria-label={`${CALLOUT_LABELS[c.kind]}: ${c.title}`}>
                  <span className="zg-callout-tag">{CALLOUT_LABELS[c.kind]}</span>
                  <h3>{c.title}</h3>
                  {c.body.map((bp) => (
                    <p key={bp.slice(0, 48)}>{formatRichText(bp)}</p>
                  ))}
                  {c.list && (
                    <ul>
                      {c.list.map((item) => (
                        <li key={item.slice(0, 48)}>{formatRichText(item)}</li>
                      ))}
                    </ul>
                  )}
                </aside>
              ))}
            {filteredSets && filteredSets.length > 0 && (
              <ul className="zg-guide-sets">
                {filteredSets.map((key) => {
                  const set = SET_BY_KEY[key]
                  if (!set) return null
                  const rawUsers = AGENTS_BY_SET.get(key) ?? []
                  // Prioriza agentes que correspondem à busca para nunca ficarem ocultos atrás do "+N"
                  const users = normSetQ
                    ? [...rawUsers].sort((a, b) => Number(normSearch(b.name).includes(normSetQ)) - Number(normSearch(a.name).includes(normSetQ)))
                    : rawUsers
                  const expanded = expandedSets.has(key)
                  const visibleUsers = expanded ? users : users.slice(0, 8)
                  return (
                    <li key={key}>
                      <img src={discSetImage(key) ?? ''} alt="" width={46} height={46} loading="lazy" decoding="async" />
                      <div>
                        <b>{set.name}</b>
                        <small className="zg-set-two">2p: {formatTwoPiece(key, set.two)}</small>
                        <p className="zg-set-four">
                          <b>4p:</b> {set.fourSummary}
                        </p>
                        {users.length > 0 && (
                          <div className="zzz-set-usedby">
                            <span>Recomendado para:</span>
                            {visibleUsers.map((u) => (
                              <a key={u.key} href={href(GAME, 'agentes', slugOf(u))}>
                                {u.name}
                              </a>
                            ))}
                            {users.length > 8 && (
                              <button type="button" className="zzz-set-more" onClick={() => toggleExpandSet(key)}>
                                {expanded ? 'Mostrar menos' : `+${users.length - 8} mais`}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
            {s.qa && s.qa.length > 0 && (
              <div className="zg-qa" aria-label="Dúvidas específicas">
                <p className="zg-qa-head">Dúvidas específicas e casos de borda</p>
                {s.qa.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <p>{formatRichText(item.a)}</p>
                  </details>
                ))}
              </div>
            )}
            {s.links && s.links.length > 0 && (
              <ul className="zg-guide-links" aria-label="Links relacionados">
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
        )
      })}

      <div style={{ margin: '18px 0 8px' }}>
        <button type="button" className="guide-top-btn" onClick={scrollToTop}>
          ↑ Voltar ao topo
        </button>
      </div>

      <nav className="sp-pager" aria-label="Outros guias">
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

/* ------------------------------------------------------------------ catálogo de W-Engines */

const WENGINE_SECOND_STATS = Array.from(new Set(WENGINES.map((w) => w.secondStat))).sort((a, b) =>
  statLabel(a).localeCompare(statLabel(b), 'pt-BR'),
)

function WenginesCatalog() {
  const [q, setQ] = useState(() => takePrefillSearch('#/zzz/w-engines') ?? '')
  const [rank, setRank] = useState<'S' | 'A' | 'B' | null>(null)
  const [spec, setSpec] = useState<Specialty | null>(null)
  const [secondStat, setSecondStat] = useState('')

  const list = useMemo(() => {
    const term = normSearch(q)
    return ORDERED_WENGINES.filter((w) => {
      if (rank && w.rarity !== rank) return false
      if (spec && w.type !== spec) return false
      if (secondStat && w.secondStat !== secondStat) return false
      if (!term) return true
      const owner = SIGNATURE_OWNER[w.key]
      const users = AGENTS_BY_WENGINE.get(w.key) ?? []
      const hay = normSearch(
        `${w.name} ${w.key} ${SPECIALTY_LABELS[w.type]} ${statLabel(w.secondStat)} ${owner?.name ?? ''}`,
      )
      return hay.includes(term) || users.some((u) => normSearch(u.agent.name).includes(term))
    })
  }, [q, rank, spec, secondStat])

  const hasFilter = Boolean(rank || spec || secondStat || q.trim())
  const clearAll = () => {
    setQ('')
    setRank(null)
    setSpec(null)
    setSecondStat('')
  }

  return (
    <>
      <PageHead kicker="Zenless Zone Zero" title={`W-Engines (${WENGINES.length})`}>
        <p>
          Catálogo completo das {WENGINES.length} W-Engines do jogo com stats base no nível 60, atributo secundário, dono da assinatura e quais agentes mais aproveitam cada uma.
        </p>
      </PageHead>

      <div className="sp-filters" role="group" aria-label="Filtros de W-Engines">
        <div className="sp-filter">
          <span>Busca</span>
          <div>
            <input
              className="zg-search"
              type="search"
              placeholder="Nome da W-Engine, stat ou agente…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Buscar W-Engine por nome, stat ou agente"
            />
          </div>
        </div>
        <div className="sp-filter">
          <label htmlFor="zg-we-sec">Secundário</label>
          <div>
            <select id="zg-we-sec" className="zg-search" value={secondStat} onChange={(e) => setSecondStat(e.target.value)}>
              <option value="">Todos os stats secundários</option>
              {WENGINE_SECOND_STATS.map((st) => (
                <option key={st} value={st}>
                  {statLabel(st)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <FilterRow
          label="Especialidade"
          value={spec}
          options={(Object.keys(SPECIALTY_LABELS) as Specialty[]).map((s) => [s, SPECIALTY_LABELS[s], specialtyIcon(s)])}
          onChange={setSpec}
        />
        <FilterRow
          label="Rank"
          value={rank}
          rank
          options={[
            ['S', 'Rank S', rankIcon('S')],
            ['A', 'Rank A', rankIcon('A')],
            ['B', 'Rank B', rankIcon('B')],
          ]}
          onChange={setRank}
        />
      </div>

      <p className="sp-count" aria-live="polite">
        {list.length} {list.length === 1 ? 'W-Engine' : 'W-Engines'}
        {hasFilter && (
          <>
            {' · '}
            <button type="button" className="linkish" onClick={clearAll}>
              Limpar filtros
            </button>
          </>
        )}
      </p>

      {list.length ? (
        <ul className="zg-we-grid">
          {list.map((w) => {
            const owner = SIGNATURE_OWNER[w.key]
            const users = AGENTS_BY_WENGINE.get(w.key) ?? []
            return (
              <li key={w.key} className={`zg-we-card r-${w.rarity.toLowerCase()}`}>
                <div className="zg-we-head">
                  <span className="zg-we-thumb">
                    <Icon src={wengineImage(w.key)} alt="" size={52} />
                  </span>
                  <div className="zg-we-title">
                    <span className="zg-we-badges">
                      <Icon src={rankIcon(w.rarity)} alt={`Rank ${w.rarity}`} size={20} />
                      <span className="sp-chip">
                        <Icon src={specialtyIcon(w.type)} alt="" size={13} />
                        {SPECIALTY_LABELS[w.type]}
                      </span>
                      {owner && (
                        <a className="zg-we-sig" href={href(GAME, 'agentes', slugOf(owner))}>
                          Assinatura · {owner.name}
                        </a>
                      )}
                    </span>
                    <b>{w.name}</b>
                  </div>
                </div>
                <dl className="zg-we-stats">
                  <div>
                    <dt>{w.baseStat.toUpperCase()} base (nv. 60)</dt>
                    <dd>{Math.round(w.baseValue).toLocaleString('pt-BR')}</dd>
                  </div>
                  <div>
                    <dt>{statLabel(w.secondStat)}</dt>
                    <dd>{fmtNum(w.secondValue, w.secondStat.endsWith('_'))}</dd>
                  </div>
                </dl>
                {users.length > 0 && (
                  <div className="zzz-set-usedby">
                    <span>Usado por:</span>
                    {users.slice(0, 6).map(({ agent, perf, refine }) => (
                      <a key={agent.key} href={href(GAME, 'agentes', slugOf(agent))} title={`${Math.round(perf)}% (R${refine})`}>
                        <img src={agentIcon(agent.key) ?? ''} alt="" width={20} height={20} loading="lazy" decoding="async" />
                        {agent.name}
                      </a>
                    ))}
                    {users.length > 6 && <span>+{users.length - 6}</span>}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="sp-empty" role="status">
          Nenhuma W-Engine com esses filtros.{' '}
          <button type="button" className="linkish" onClick={clearAll}>
            Limpar filtros
          </button>
        </p>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ lista de agentes */

type Filter = { attr: Attribute | null; spec: Specialty | null; rank: 'S' | 'A' | null; faction: string; q: string }
const EMPTY_ZZZ_FILTER: Filter = { attr: null, spec: null, rank: null, faction: '', q: '' }
const ZZZ_FACTION_OPTIONS = Array.from(new Set(ORDERED_AGENTS.map((a) => a.faction))).sort((a, b) =>
  (FACTIONS[a] ?? a).localeCompare(FACTIONS[b] ?? b, 'pt-BR'),
)

function loadZzzFilters(): Filter {
  const oneShot = sessionTake('zg:attr') as Attribute | null
  if (oneShot) {
    const next = { ...EMPTY_ZZZ_FILTER, attr: oneShot }
    sessionSet('zg:filters', JSON.stringify(next))
    return next
  }
  const raw = sessionGet('zg:filters')
  if (!raw) return EMPTY_ZZZ_FILTER
  try {
    return { ...EMPTY_ZZZ_FILTER, ...JSON.parse(raw) }
  } catch {
    return EMPTY_ZZZ_FILTER
  }
}

type AgentViewMode = 'poster' | 'compact'

function loadZzzView(): AgentViewMode {
  return sessionGet('zg:agents:view') === 'compact' ? 'compact' : 'poster'
}

function AgentList() {
  const [f, setF] = useState<Filter>(loadZzzFilters)
  const [view, setView] = useState<AgentViewMode>(loadZzzView)
  useEffect(() => {
    sessionSet('zg:filters', JSON.stringify(f))
  }, [f])
  useEffect(() => {
    sessionSet('zg:agents:view', view)
  }, [view])
  const list = useMemo(() => {
    const q = normSearch(f.q)
    return ORDERED_AGENTS.filter((a) => {
      if (f.attr && a.attribute !== f.attr) return false
      if (f.spec && a.specialty !== f.spec) return false
      if (f.rank && a.rarity !== f.rank) return false
      if (f.faction && a.faction !== f.faction) return false
      if (!q) return true
      const hay = normSearch(
        `${a.name} ${FACTIONS[a.faction] ?? a.faction} ${AGENT_GUIDE_BY_KEY[a.key]?.role ?? ''} ${ATTRIBUTE_LABELS[a.attribute]} ${SPECIALTY_LABELS[a.specialty]}`,
      )
      return hay.includes(q)
    })
  }, [f])
  const hasFilter = Boolean(f.attr || f.spec || f.rank || f.faction || f.q.trim())
  const activeChips: { key: string; label: string; clear: () => void }[] = []
  if (f.q.trim()) activeChips.push({ key: 'q', label: `"${f.q.trim()}"`, clear: () => setF({ ...f, q: '' }) })
  if (f.faction) activeChips.push({ key: 'fac', label: FACTIONS[f.faction] ?? f.faction, clear: () => setF({ ...f, faction: '' }) })
  if (f.attr) activeChips.push({ key: 'attr', label: ATTRIBUTE_LABELS[f.attr], clear: () => setF({ ...f, attr: null }) })
  if (f.spec) activeChips.push({ key: 'spec', label: SPECIALTY_LABELS[f.spec], clear: () => setF({ ...f, spec: null }) })
  if (f.rank) activeChips.push({ key: 'rank', label: `Rank ${f.rank}`, clear: () => setF({ ...f, rank: null }) })

  return (
    <>
      <PageHead kicker="Zenless Zone Zero · Inter-Knot" title="Agentes">
        <p>Abra um agente para ver como jogar com ele e a build recomendada: W-Engines, sets de discos, mains dos discos 4, 5 e 6, substats, metas e times.</p>
      </PageHead>

      <div className="sp-filters zg-roster-filters" role="group" aria-label="Filtros de agentes">
        <div className="zg-filter-bar">
          <div className="zg-search-wrap">
            <span className="zg-search-ico" aria-hidden>
              ⌕
            </span>
            <input
              className="zg-search"
              type="search"
              placeholder="Buscar agente, facção ou função…"
              value={f.q}
              onChange={(e) => setF({ ...f, q: e.target.value })}
              aria-label="Buscar agente por nome, facção ou função"
            />
            {f.q && (
              <button type="button" className="zg-search-clear" onClick={() => setF({ ...f, q: '' })} aria-label="Limpar busca">
                ✕
              </button>
            )}
          </div>

          <label className="zg-select-wrap">
            <span className="sr-only">Facção</span>
            <select id="zg-faction" className="zg-search zg-select" value={f.faction} onChange={(e) => setF({ ...f, faction: e.target.value })}>
              <option value="">Todas as facções</option>
              {ZZZ_FACTION_OPTIONS.map((fac) => (
                <option key={fac} value={fac}>
                  {FACTIONS[fac] ?? fac}
                </option>
              ))}
            </select>
          </label>

          <div className="zg-rank-inline" role="group" aria-label="Filtrar por rank">
            <button type="button" aria-pressed={f.rank === null} onClick={() => setF({ ...f, rank: null })}>
              Todos
            </button>
            {(['S', 'A'] as const).map((r) => (
              <button
                key={r}
                type="button"
                className="zg-chip"
                aria-pressed={f.rank === r}
                onClick={() => setF({ ...f, rank: f.rank === r ? null : r })}
                aria-label={`Rank ${r}`}
              >
                {rankIcon(r) && <img src={rankIcon(r)!} alt="" width={22} height={22} loading="lazy" decoding="async" />}
              </button>
            ))}
          </div>

          <div className="zg-view-toggle" role="group" aria-label="Modo de visualização">
            <button type="button" aria-pressed={view === 'poster'} onClick={() => setView('poster')}>
              Pôster
            </button>
            <button type="button" aria-pressed={view === 'compact'} onClick={() => setView('compact')}>
              Compacto
            </button>
          </div>
        </div>

        <div className="zg-filter-rows">
          <FilterRow
            label="Atributo"
            value={f.attr}
            options={(Object.keys(ATTRIBUTE_LABELS) as Attribute[]).map((a) => [a, ATTRIBUTE_LABELS[a], elementIcon(a), attrStyle(a)])}
            onChange={(attr) => setF({ ...f, attr })}
          />
          <FilterRow
            label="Especialidade"
            value={f.spec}
            options={(Object.keys(SPECIALTY_LABELS) as Specialty[]).map((s) => [s, SPECIALTY_LABELS[s], specialtyIcon(s)])}
            onChange={(spec) => setF({ ...f, spec })}
          />
        </div>
      </div>

      <div className="zg-roster-status" aria-live="polite">
        <span className="zg-roster-count">
          <strong>{list.length}</strong>
          <span>
            {hasFilter ? ` de ${ORDERED_AGENTS.length}` : ''} {list.length === 1 ? 'agente' : 'agentes'}
          </span>
        </span>
        {activeChips.length > 0 && (
          <div className="zg-active-chips">
            {activeChips.map((c) => (
              <button key={c.key} type="button" className="zg-active-chip" onClick={c.clear}>
                <span>{c.label}</span>
                <i aria-hidden>✕</i>
              </button>
            ))}
            <button type="button" className="zg-clear-all" onClick={() => setF(EMPTY_ZZZ_FILTER)}>
              Limpar tudo
            </button>
          </div>
        )}
      </div>

      {list.length ? (
        view === 'poster' ? (
          <ul className="zg-roster-grid">
            {list.map((a) => (
              <li key={a.key}>
                <FeaturedAgentCard a={a} />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="sp-grid zg-compact-grid">
            {list.map((a) => (
              <li key={a.key}>
                <AgentCard a={a} />
              </li>
            ))}
          </ul>
        )
      ) : (
        <p className="sp-empty">
          Nenhum agente com esses filtros.{' '}
          <button type="button" className="linkish" onClick={() => setF(EMPTY_ZZZ_FILTER)}>
            Limpar filtros
          </button>
        </p>
      )}
    </>
  )
}

/**
 * Uma linha de filtros. Cada opção pode levar o ícone original do jogo (atributo, especialidade, rank) e a cor do
 * atributo; no rank, o ícone basta e o nome fica só para leitores de tela.
 */
function FilterRow<T extends string>({
  label,
  value,
  options,
  onChange,
  rank,
}: {
  label: string
  value: T | null
  options: [T, string, (string | null)?, CSSProperties?][]
  onChange: (v: T | null) => void
  rank?: boolean
}) {
  const labelId = `zg-filter-${label.toLowerCase().replace(/[^a-z0-9]/g, '')}`
  return (
    <div className={`sp-filter${rank ? ' zg-filter-rank' : ''}`} role="group" aria-labelledby={labelId}>
      <span id={labelId}>{label}</span>
      <div>
        <button type="button" aria-pressed={value === null} onClick={() => onChange(null)}>
          Todos
        </button>
        {options.map(([v, l, icon, style]) => (
          <button key={v} type="button" className={icon ? 'zg-chip' : undefined} style={style} aria-pressed={value === v} onClick={() => onChange(value === v ? null : v)}>
            {icon && <img src={icon} alt="" width={rank ? 26 : 18} height={rank ? 26 : 18} loading="lazy" decoding="async" />}
            <span className={rank ? 'sr-only' : undefined}>{l}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ ficha do agente */

function Priority({ alts }: { alts: string[][] }) {
  return (
    <span className="zg-prio">
      {alts.map((group, i) => (
        <span key={group.join('+')}>
          {i > 0 && <i aria-label="melhor que o seguinte">›</i>}
          <b>{group.map(statLabel).join(' = ')}</b>
        </span>
      ))}
    </span>
  )
}

function AgentPage({ a }: { a: AgentData }) {
  const [portraitBroken, setPortraitBroken] = useState(false)
  useEffect(() => {
    setPortraitBroken(false)
  }, [a.key])
  const build = PRYDWEN[a.key]
  const playbook = AGENT_GUIDE_BY_KEY[a.key]
  const teams = TEAMS[a.key]?.teams ?? []
  const sources = RECOMMENDED[a.key]?.sources ?? []
  const engines = build ? build.engines.filter((e, i, all) => all.findIndex((o) => o.key === e.key && o.refine === e.refine) === i) : []
  const idx = ORDERED_AGENTS.indexOf(a)
  const prev = ORDERED_AGENTS[(idx - 1 + ORDERED_AGENTS.length) % ORDERED_AGENTS.length]
  const next = ORDERED_AGENTS[(idx + 1) % ORDERED_AGENTS.length]
  const coreBonus = Object.entries(a.core ?? {})
  const portraitSrc = agentPortrait(a.key)
  return (
    <article className="sp-char zg-agent" style={attrStyle(a.attribute)}>
      <nav className="sp-crumbs" aria-label="Caminho">
        <a href={href(GAME)}>Zenless Zone Zero</a> / <a href={href(GAME, 'agentes')}>Agentes</a> / <span>{a.name}</span>
      </nav>

      <header className="zg-agent-head">
        <div
          className="zg-agent-art"
          style={AGENT_POSTER_FRAME[a.key]?.tx ? ({ '--detail-tx': AGENT_POSTER_FRAME[a.key].tx } as CSSProperties) : undefined}
          aria-hidden
        >
          {!portraitBroken && portraitSrc ? (
            <img src={portraitSrc} alt="" decoding="async" onError={() => setPortraitBroken(true)} />
          ) : (
            <img src={agentIcon(a.key) ?? ''} alt="" decoding="async" />
          )}
        </div>
        <div className="sp-char-id">
          <p className="hub-kicker">{FACTIONS[a.faction] ?? a.faction}</p>
          <h1>{a.name}</h1>
          <p className="sp-card-tags">
            <span className="sp-chip">
              <Icon src={rankIcon(a.rarity)} alt="" size={16} />
              Rank {a.rarity}
            </span>
            <span className="sp-chip sp-attr">
              <Icon src={elementIcon(a.attribute)} alt="" size={14} />
              {ATTRIBUTE_LABELS[a.attribute]}
            </span>
            <span className="sp-chip">
              <Icon src={specialtyIcon(a.specialty)} alt="" size={14} />
              {SPECIALTY_LABELS[a.specialty]}
            </span>
            {playbook?.provisional && (
              <span className="sp-chip zg-prov" title="Ficha baseada nos dados preliminares do Zenless Optimizer">
                Ficha provisória
              </span>
            )}
          </p>
          <div className="sp-cta">
            <a className="sp-btn primary" href="#/otimizar" onClick={() => useStore.getState().setAgent(a.key)}>
              Otimizar {a.name}
            </a>
            <a className="sp-btn" href="#/avaliar" onClick={() => useStore.getState().setAgent(a.key)}>
              Avaliar a minha build
            </a>
          </div>
          <dl className="sp-facts zg-base">
            <div>
              <dt>HP</dt>
              <dd>{fmtNum(a.base.hp, false)}</dd>
            </div>
            <div>
              <dt>ATK</dt>
              <dd>{fmtNum(a.base.atk, false)}</dd>
            </div>
            <div>
              <dt>DEF</dt>
              <dd>{fmtNum(a.base.def, false)}</dd>
            </div>
            <div>
              <dt>Impacto</dt>
              <dd>{fmtNum(a.base.impact, false)}</dd>
            </div>
            <div>
              <dt>Maestria Anom.</dt>
              <dd>{fmtNum(a.base.anomMas, false)}</dd>
            </div>
            <div>
              <dt>Prof. Anomalia</dt>
              <dd>{fmtNum(a.base.anomProf, false)}</dd>
            </div>
          </dl>
          <p className="sp-src">
            Stats base no nível 60, sem núcleo.
            {coreBonus.length ? <> Núcleo F soma: {coreBonus.map(([k, v]) => `${statLabel(k)} +${fmtNum(v, k.endsWith('_'))}`).join(', ')}.</> : null}
          </p>
        </div>
      </header>

      {playbook && (
        <section className="sp-sec zg-playbook" aria-labelledby="zg-playbook">
          <h2 id="zg-playbook">Como jogar e montar</h2>
          <div className="zg-playbook-banner">
            <b>{playbook.role}</b>
            <p>
              <span>Sinergia de trio:</span> {playbook.abilityCondition}
            </p>
          </div>
          <div className="zg-playbook-grid">
            <article>
              <h3>Como o kit funciona</h3>
              <p>{formatRichText(playbook.coreMechanic)}</p>
            </article>
            <article>
              <h3>O que fazer em luta</h3>
              <p>{formatRichText(playbook.howToPlay)}</p>
            </article>
            <article>
              <h3>Por que essa build</h3>
              <p>{formatRichText(playbook.buildWhy)}</p>
            </article>
          </div>
        </section>
      )}

      {build ? (
        <>
          <section className="sp-sec" aria-labelledby="zg-we">
            <h2 id="zg-we">W-Engines</h2>
            <p className="sp-sub">Desempenho relativo à melhor opção, com o refino indicado (assinatura em R1; S em R1, A e B em R5).</p>
            <ul className="zg-rank">
              {engines.map((e) => {
                const w = WENGINE_BY_KEY[e.key]
                const label = w?.name ?? e.name
                return (
                  <li key={`${e.key}-${e.refine}`}>
                    <Icon src={wengineImage(e.key)} alt="" size={40} />
                    <span className="zg-rank-name">
                      <b>
                        <a
                          className="zg-we-inline"
                          href={href(GAME, 'w-engines')}
                          onClick={(ev) => {
                            if (!ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !ev.altKey && ev.button === 0) {
                              setPrefillSearch('#/zzz/w-engines', label)
                            }
                          }}
                        >
                          {label}
                        </a>
                      </b>
                      <small>
                        {w ? `Rank ${w.rarity} · ` : ''}R{e.refine}
                        {w ? ` · ${w.baseStat.toUpperCase()} ${Math.round(w.baseValue)} · ${statLabel(w.secondStat)} ${fmtNum(w.secondValue, w.secondStat.endsWith('_'))}` : ''}
                      </small>
                    </span>
                    <Bar value={e.perf} />
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="sp-sec" aria-labelledby="zg-sets">
            <h2 id="zg-sets">Discos</h2>
            <div className="sp-build">
              <div className="sp-gear">
                <h3>Set de 4 peças</h3>
                <ul className="zg-rank">
                  {build.sets.map((s) => {
                    const set = SET_BY_KEY[s.key]
                    return (
                      <li key={s.key}>
                        <Icon src={discSetImage(s.key)} alt="" size={40} />
                        <span className="zg-rank-name">
                          <b>{set?.name ?? s.name}</b>
                          <small>4 peças{set ? ` · 2p: ${formatTwoPiece(s.key, set.two)}` : ''}</small>
                          {set?.fourSummary && <span className="zzz-item-meta">4p: {set.fourSummary}</span>}
                        </span>
                        <Bar value={s.perf} />
                      </li>
                    )
                  })}
                </ul>
                {build.twoPc.length > 0 && (
                  <>
                    <h3>Set de 2 peças</h3>
                    <ul className="zg-two">
                      {build.twoPc.map((s) => {
                        const set = SET_BY_KEY[s.key]
                        return (
                          <li key={s.key} title={set ? formatTwoPiece(s.key, set.two) : undefined}>
                            <Icon src={discSetImage(s.key)} alt="" size={28} />
                            <span>
                              {set?.name ?? s.name}
                              {set && <small className="zzz-item-meta">{formatTwoPiece(s.key, set.two)}</small>}
                            </span>
                          </li>
                        )
                      })}
                    </ul>
                  </>
                )}
              </div>
              <div className="sp-gear">
                {build.builds.map((b, i) => (
                  <div key={b.label ?? i} className="zg-mains">
                    <h3>{b.label ? `Mains: ${b.label}` : 'Mains e substats'}</h3>
                    <dl>
                      {(['4', '5', '6'] as const).map((slot) =>
                        b.mains[slot] ? (
                          <div key={slot}>
                            <dt>Disco {slot}</dt>
                            <dd>
                              <Priority alts={b.mains[slot]} />
                            </dd>
                          </div>
                        ) : null,
                      )}
                      <div>
                        <dt>Substats</dt>
                        <dd>
                          <Priority alts={b.subs} />
                        </dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {build.targets.length > 0 && (
            <section className="sp-sec" aria-labelledby="zg-targets">
              <h2 id="zg-targets">Metas de stat</h2>
              <p className="sp-sub">Valores no fim do jogo (nível 60), na ficha do agente fora de combate.</p>
              <ul className="zg-targets">
                {build.targets.map((t) => {
                  const pct = t.stat.endsWith('_')
                  return (
                    <li key={t.stat} className={t.optional ? 'opt' : undefined}>
                      <span>{statLabel(t.stat)}</span>
                      <b>
                        {t.cap ? 'até ' : ''}
                        {fmtNum(t.min, pct)}
                        {t.max != null ? ` – ${fmtNum(t.max, pct)}` : ''}
                        {t.cap ? '' : '+'}
                      </b>
                      {t.optional && <small>opcional</small>}
                      {t.cap && <small>não passe disso</small>}
                    </li>
                  )
                })}
              </ul>
            </section>
          )}
        </>
      ) : (
        <p className="sp-empty">Ainda não há build recomendada para este agente.</p>
      )}

      {teams.length > 0 && (
        <section className="sp-sec" aria-labelledby="zg-teams">
          <h2 id="zg-teams">Times</h2>
          <ul className="zg-teams">
            {teams.map((t) => (
              <li key={t.join('+')}>
                <TeamMember a={a} />
                {t.map((k) => (AGENT_BY_KEY[k] ? <TeamMember key={k} a={AGENT_BY_KEY[k]} link /> : null))}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="sp-sec" aria-labelledby="zg-src">
        <h2 id="zg-src">Fontes</h2>
        <ul className="sp-links">
          {build && (
            <li>
              <a href={`https://www.prydwen.gg/zenless/characters/${build.slug}`} target="_blank" rel="noreferrer">
                <b>Prydwen</b>
                <small>Aba Build: W-Engines, discos e metas</small>
                <span aria-hidden>↗</span>
              </a>
            </li>
          )}
          {sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                <b>{s.label.split(':')[0]}</b>
                <small>Build alternativa</small>
                <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <nav className="sp-pager" aria-label="Outros agentes">
        <a href={href(GAME, 'agentes', slugOf(prev))}>
          <small>← Anterior</small>
          <b>{prev.name}</b>
        </a>
        <a href={href(GAME, 'agentes', slugOf(next))}>
          <small>Próximo →</small>
          <b>{next.name}</b>
        </a>
      </nav>
    </article>
  )
}

function Bar({ value }: { value: number }) {
  return (
    <span className="zg-bar" title={`${value.toLocaleString('pt-BR')}% da melhor opção`}>
      <span style={{ width: `${Math.max(4, Math.min(100, value))}%` }} />
      <b>{Math.round(value)}%</b>
    </span>
  )
}

function TeamMember({ a, link }: { a: AgentData; link?: boolean }) {
  const body = (
    <>
      <img src={agentIcon(a.key) ?? ''} alt="" width={44} height={44} loading="lazy" decoding="async" />
      <span>{a.name}</span>
    </>
  )
  return link ? (
    <a className="zg-member" href={href(GAME, 'agentes', slugOf(a))} style={attrStyle(a.attribute)}>
      {body}
    </a>
  ) : (
    <span className="zg-member is-self" style={attrStyle(a.attribute)}>
      {body}
    </span>
  )
}

function NotFound() {
  return (
    <PageHead kicker="Zenless Zone Zero" title="Página não encontrada">
      {/* o Bangboo do "404 · Page not found" do site oficial do jogo */}
      <img className="zg-404" src={siteArt('bangboo-404')} alt="" width={461} height={580} decoding="async" />
      <p>
        Esse endereço não existe. Volte para a <a href={href(GAME)}>visão geral</a> ou veja os <a href={href(GAME, 'agentes')}>agentes</a> e{' '}
        <a href={href(GAME, 'guias')}>guias</a>.
      </p>
    </PageHead>
  )
}
