import { type CSSProperties, type RefObject, useEffect, useId, useRef, useState } from 'react'
import { GAME_BY_ID, GAMES, type GameEntry } from './games'
import { openGlobalSearch } from './GlobalSearch'
import { countdown, daysUntil, longDate, shortDate } from './launch'
import { prefersReducedMotion, useBoot, useReveal, useScrollDrive, useSpotlight } from './motion'
import { drawPull } from './pull'
import { ROSTER, type RosterEntry } from './roster'
import { ScrolltideShader } from './ScrolltideShader'
import { TOOLS } from './search'
import { focusMainContent } from './text'
import './motion.css'
import './home-motion.css'

const BASE = import.meta.env?.BASE_URL ?? '/'
const GAME_IDS = GAMES.map((g) => g.id)

type QuickLink = { id: string; label: string; title: string; href: string }

const SHORT_LABEL: Record<string, string> = {
  'tool:zzz-eval': 'Avaliar',
  'tool:zzz-discs': 'Discos',
  'tool:zzz-agents': 'Agentes',
  'tool:zzz-wengines': 'W-Engines',
  'tool:sp-chars': 'Personagens',
  'tool:sp-times': 'Times',
  'tool:ef-ops': 'Operadores',
  'tool:ef-teams': 'Times',
  'tool:ef-factories': 'Fábricas AIC',
  'tool:gi-chars': 'Personagens',
  'tool:gi-equip': 'Equipamentos',
  'tool:gi-teams': 'Times e Reações',
  'tool:hsr-chars': 'Personagens',
  'tool:hsr-equip': 'Relíquias e Cones',
  'tool:hsr-teams': 'Times e VEL',
}

const EXTRA_LINKS: Record<string, QuickLink[]> = {
  'silver-palace': [
    {
      id: 'quick:sp-equip',
      label: 'Equipamentos',
      title: 'Implementos 4p e Epifanias do beta',
      href: '#/silver-palace/guias/equipamentos',
    },
    {
      id: 'quick:sp-guides',
      label: 'Guias',
      title: 'Reator de Silverium, Motives, combate e progressão',
      href: '#/silver-palace/guias',
    },
  ],
  endfield: [
    {
      id: 'quick:ef-guides',
      label: 'Guias',
      title: 'Combate Arts, equipamentos T4, armas e progressão',
      href: '#/endfield/guias',
    },
  ],
  genshin: [
    {
      id: 'quick:gi-guides',
      label: 'Guias',
      title: 'Reações Elementais, Artefatos, Recarga, Abismo e Teatro Imaginário',
      href: '#/genshin/guias',
    },
  ],
  'star-rail': [
    {
      id: 'quick:hsr-guides',
      label: 'Guias',
      title: 'Action Value (VEL), Super Quebra, Relíquias, Recordação e Endgame',
      href: '#/star-rail/guias',
    },
  ],
}

/**
 * Página inicial do Helper. A identidade vem do que todo gacha tem em comum: a escala de raridade (azul, roxo,
 * dourado) e a tela de resultado de uma tiragem de 10. A tiragem mistura personagens de todos os jogos, e cada carta
 * mostra a raridade e o nome do jeito do seu jogo. Os banners de cada jogo levam à página dele.
 */
export function Home({ missing }: { missing?: string }) {
  const [pulls, setPulls] = useState(0)
  const [pull, setPull] = useState(() => drawPull(ROSTER, GAME_IDS))
  const again = () => {
    setPull(drawPull(ROSTER, GAME_IDS))
    setPulls((n) => n + 1)
  }
  const mainRef = useRef<HTMLElement>(null)
  // a abertura (título e tiragem) tem a entrada própria; o resto sobe ao entrar na tela
  useReveal(mainRef, 'home', { selector: '.home-main > section:not(.home-hero) > *, .home-games > li' })
  useScrollDrive()
  useSpotlight(mainRef, '.home-poster, .pull-card')
  const [boot, skipBoot] = useBoot('home:boot', 2450)
  usePosterTilt(mainRef)
  const rareCount = pull.filter((r) => r.rarity === 5).length

  return (
    <div className="home">
      {boot && <HomeBoot onSkip={skipBoot} />}
      <span className="home-sky" aria-hidden />
      <ScrolltideShader />
      <span className="home-aurora" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      <a
        className="hub-skip-link"
        href="#home-main"
        onClick={(e) => {
          e.preventDefault()
          focusMainContent('home-main')
        }}
      >
        Pular para o conteúdo
      </a>
      <header className="home-top">
        <a className="home-brand" href="#/" aria-label="Helper, página inicial">
          <HelperMark />
          <span>Helper</span>
        </a>
        <nav className="home-quick-nav" aria-label="Acesso rápido aos jogos">
          {GAMES.map((g) => (
            <a key={g.id} href={g.href} className="home-quick-pill" style={{ '--gc': g.accent } as CSSProperties}>
              <img src={g.icon} alt="" width={16} height={16} decoding="async" />
              <span>{g.short}</span>
            </a>
          ))}
        </nav>
        <button type="button" className="home-search-btn" onClick={openGlobalSearch} aria-label="Buscar personagens, guias e ferramentas (Ctrl+K)">
          <span aria-hidden>⌕</span>
          <span>Buscar</span>
          <kbd>Ctrl K</kbd>
        </button>
      </header>

      <span className="hub-progress" aria-hidden />
      <main className="home-main" id="home-main" tabIndex={-1} ref={mainRef}>
        {missing && (
          <p className="home-missing" role="alert">
            Não existe nenhum jogo em <code>#/{missing}</code>. Escolha um dos jogos abaixo.
          </p>
        )}

        <section className="home-hero" aria-labelledby="home-title">
          <h1 id="home-title" className="home-title">
            {/* cada palavra sobe na sua vez (o leitor de tela lê a frase inteira, os spans não mudam nada) */}
            {'Guias e ferramentas para os seus gachas.'.split(' ').map((w, i, arr) => (
              <span key={i} className={i === arr.length - 1 ? 'home-w is-accent' : 'home-w'} style={{ '--w': i } as CSSProperties}>
                {w}
                {i < arr.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>
          <p className="home-lead">Fichas, builds, times e o otimizador de discos — tudo em português.</p>

          <ol className="pull" key={pulls} aria-label="Tiragem de 10 personagens">
            {pull.map((r, i) => (
              <li key={`${r.game}-${r.id}`} style={{ '--i': i } as CSSProperties}>
                <PullCard r={r} />
              </li>
            ))}
          </ol>

          <div className="pull-foot">
            <p className="pull-hint">
              Clique em uma carta para abrir a ficha
              <span className="pull-tally" aria-hidden>
                <span className="pull-tally-sep">·</span>
                <span className="pull-tally-5">
                  ✦ {rareCount} {rareCount === 1 ? 'raro' : 'raros'}
                </span>
              </span>
            </p>
            <button type="button" className="pull-again" onClick={again}>
              <HelperMark />
              Puxar de novo
              {/* anel que sai do botão a cada tiragem: a chave nova faz a animação rodar de novo, sem tirar o foco */}
              {pulls > 0 && <span key={pulls} className="pull-again-burst" aria-hidden />}
            </button>
          </div>

          <p className="sr-only" aria-live="polite">
            {pulls > 0 ? `Nova tiragem: ${pull.map((r) => r.name).join(', ')}.` : ''}
          </p>
        </section>

        <div className="home-ticker" aria-hidden="true">
          <div className="home-ticker-track">
            {[0, 1].map((dup) => (
              <span key={dup} className="home-ticker-group">
                <span>Genshin Impact · 122 personagens</span>
                <i className="home-ticker-star">✦</i>
                <span>Honkai: Star Rail · 93 passageiros</span>
                <i className="home-ticker-star">✦</i>
                <span>Zenless Zone Zero · 62 agentes</span>
                <i className="home-ticker-star">✦</i>
                <span>Arknights: Endfield · 34 operadores</span>
                <i className="home-ticker-star">✦</i>
                <span>Silver Palace · 15 personagens</span>
                <i className="home-ticker-star">✦</i>
                <span>Calculadoras de CV, VEL &amp; Ciclo 0</span>
                <i className="home-ticker-star">✦</i>
              </span>
            ))}
          </div>
        </div>

        <section className="home-games-sec" aria-labelledby="home-games-title">
          <h2 id="home-games-title" className="home-h2">
            Jogos
          </h2>
          <ul className="home-games">
            {GAMES.map((g) => {
              const links: QuickLink[] = [
                ...TOOLS.filter((t) => t.game === g.id && t.id !== 'tool:zzz-opt').map((t) => ({
                  id: t.id,
                  label: SHORT_LABEL[t.id] ?? shortToolName(t.title),
                  title: t.subtitle,
                  href: t.href,
                })),
                ...(EXTRA_LINKS[g.id] ?? []),
              ]
              return (
                <li key={g.id} className={`home-game-col g-${g.id}`} style={{ '--gc': g.accent } as CSSProperties}>
                  <GamePoster game={g} />
                  <nav className="home-poster-links" aria-label={`Atalhos de ${g.name}`}>
                    {links.map((item) => (
                      <a key={item.id} href={item.href} title={item.title}>
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </li>
              )
            })}
          </ul>
        </section>
      </main>

      <footer className="home-foot">
        Helper é um projeto de fã, sem afiliação com os estúdios. Zenless Zone Zero, Genshin Impact e Honkai: Star Rail são da HoYoverse, Silver Palace é da Elementa e Arknights:
        Endfield é da GRYPHLINE e da Hypergryph. Os guias de Silver Palace resumem os dados do{' '}
        <a href="https://www.silverpalacemeta.com/guides" target="_blank" rel="noreferrer">
          Silver Palace Meta
        </a>
        , os de Endfield os do{' '}
        <a href="https://endfieldhub.org/tools/operator-builds" target="_blank" rel="noreferrer">
          Endfield Hub
        </a>{' '}
        e os de Genshin e Star Rail se apoiam em referências da KQM e Prydwen. A arte vem dos sites oficiais dos jogos, do Enka.Network, do StarRailRes e do Endfield Talos Wiki.
      </footer>
    </div>
  )
}

/**
 * Onde cada nome longo pode quebrar, por sílaba ("Endmi-nistrator"), quando nem com a fonte reduzida ele cabe na
 * carta. Vira hífen opcional (U+00AD), que só aparece se a quebra acontecer. Toda palavra do elenco com 8 letras ou
 * mais precisa estar aqui (o teste `roster.test.ts` confere), para nenhuma quebrar num ponto qualquer.
 */
export const SYLLABLES: Record<string, string> = {
  Alhaitham: 'Al-haitham',
  Andarilho: 'Anda-rilho',
  Arclight: 'Arc-light',
  Arlecchino: 'Arle-cchino',
  Aventurine: 'Aven-turine',
  Avywenna: 'Avy-wenna',
  Boothill: 'Boot-hill',
  Castorice: 'Casto-rice',
  Charlotte: 'Char-lotte',
  Chevreuse: 'Che-vreuse',
  Chongyun: 'Chong-yun',
  Cinderella: 'Cinde-rella',
  Clorinde: 'Clo-rinde',
  Columbina: 'Colum-bina',
  Dinheirinho: 'Di-nhei-rinho',
  Embebidor: 'Embe-bidor',
  Endministrator: 'Endmi-nistra-tor',
  Escoffier: 'Escof-fier',
  Evanescia: 'Eva-nescia',
  Fluorite: 'Fluo-rite',
  Freminet: 'Fre-minet',
  Gallagher: 'Galla-gher',
  Gilberta: 'Gil-berta',
  Gilgamesh: 'Gil-gamesh',
  Guinaifen: 'Gui-naifen',
  Harumasa: 'Haru-masa',
  Hysilens: 'Hy-silens',
  Kaedehara: 'Kaede-hara',
  Kamisato: 'Kami-sato',
  Laevatain: 'Laeva-tain',
  Mortenax: 'Mor-tenax',
  Nekomata: 'Neko-mata',
  Neuvillette: 'Neu-vil-lette',
  Ningguang: 'Ning-guang',
  Permansor: 'Per-mansor',
  Pogranichnik: 'Pogra-nichnik',
  Prateada: 'Pra-teada',
  Preservação: 'Preser-vação',
  Purrchena: 'Purr-chena',
  Remielle: 'Re-mielle',
  Sandrone: 'San-drone',
  Sangonomiya: 'Sango-nomiya',
  Severian: 'Seve-rian',
  Shikanoin: 'Shika-noin',
  Shunguang: 'Shun-guang',
  Sigewinne: 'Sige-winne',
  Snowshine: 'Snow-shine',
  Starlight: 'Star-light',
  Summeretto: 'Summe-retto',
  Sunbringer: 'Sun-brin-ger',
  Tangtang: 'Tang-tang',
  Tartaglia: 'Tar-taglia',
  Tighnari: 'Tigh-nari',
  Typhoeus: 'Ty-phoeus',
  Veraneio: 'Vera-neio',
  Vodyanitsa: 'Vodya-nitsa',
  Wriothesley: 'Wrio-thesley',
  Wulfgard: 'Wulf-gard',
  Xiangling: 'Xiang-ling',
  Yumemizuki: 'Yume-mizuki',
}

export function softHyphens(name: string): string {
  return name.replace(/[A-Za-z]{8,}/g, (w) => (SYLLABLES[w] ? SYLLABLES[w].replace(/-/g, '\u00AD') : w))
}

/** Carta da tiragem: a arte, a sigla do jogo e a raridade e o nome do jeito do jogo (rank S/A no ZZZ, estrelas nos outros). */
function PullCard({ r }: { r: RosterEntry }) {
  const game = GAME_BY_ID[r.game]
  const plain = r.name.replace(/"/g, '')
  return (
    <a className={`pull-card r${r.rarity} g-${r.game}${r.game === 'endfield' ? ` ef${Number.parseInt(r.mark, 10)}` : ''}`} href={r.href} aria-label={`${plain}, ${game.name}, ${r.mark}`}>
      <span className="pull-art" aria-hidden>
        <img src={r.img} alt="" decoding="async" style={r.pos ? { objectPosition: r.pos } : undefined} />
      </span>
      <span className="pull-game" aria-hidden>
        <img className="pull-game-ico" src={game.icon} alt="" width={13} height={13} decoding="async" />
        {game.short}
      </span>
      <span className="pull-info" aria-hidden>
        {r.game === 'zzz' ? (
          <img className="pull-rank" src={`${BASE}zzz/ui/rank/${r.mark}.webp`} alt="" width={24} height={24} />
        ) : (
          <span className="pull-stars">{'★'.repeat(Number.parseInt(r.mark, 10))}</span>
        )}
        {/* --len: a palavra mais longa; o CSS reduz a fonte para ela caber inteira na carta, sem quebrar no meio */}
        <span className="pull-name" style={{ '--len': Math.max(...r.name.split(/\s+/).map((w) => w.length)) } as CSSProperties}>
          {softHyphens(r.name)}
        </span>
      </span>
    </a>
  )
}

function GamePoster({ game }: { game: GameEntry }) {
  const cast = ROSTER.filter((r) => r.game === game.id)
  const five = cast.filter((r) => r.rarity === 5).length
  const four = cast.length - five
  // faixas do jogo (Endfield) ou as duas da tiragem (dourada e roxa)
  const tiers = game.tiers
    ? game.tiers.map((t) => ({ key: t.mark, n: cast.filter((r) => r.mark === t.mark).length, color: t.color, label: `de ${t.mark}` }))
    : [
        { key: 'c5', n: five, color: undefined, label: game.five },
        { key: 'c4', n: four, color: undefined, label: game.four },
      ]
  const poster = (
    <a className={`home-poster home-poster-${game.id}`} href={game.href}>
      <span className="home-poster-art" aria-hidden>
        <img src={game.art} alt="" width={820} height={820} loading="lazy" decoding="async" />
      </span>
      <span className="home-poster-deco" aria-hidden />
      <span className="home-poster-glare" aria-hidden />
      {game.launch && <LaunchBadge iso={game.launch} />}
      <span className="home-poster-text">
        <span className="home-poster-tag">{game.tag}</span>
        <span className="home-poster-name">{game.name}</span>
        <span className="home-poster-line">{game.line}</span>
        <span className="home-poster-cast">
          <span className="cast-bar" aria-hidden>
            {tiers.map((t) => (
              <i key={t.key} className={t.color ? undefined : t.key} style={{ flexGrow: t.n, background: t.color }} />
            ))}
          </span>
          {/* cada contagem num bloco que não quebra no meio ("5 de" numa linha e "4★" na outra), com a cor da faixa */}
          <span className="cast-count">
            <span className="cast-total">
              {cast.length} {game.noun}:
            </span>{' '}
            {tiers.map((t, i) => (
              <span key={t.key}>
                {i > 0 && <span className="cast-sep">{i === tiers.length - 1 ? ' e ' : ', '}</span>}
                <span className={t.color ? 'cast-n' : `cast-n ${t.key}`}>
                  <i className={t.color ? undefined : t.key} style={{ background: t.color }} aria-hidden />
                  {t.n} {t.label}
                </span>
              </span>
            ))}
          </span>
        </span>
        {/* o banner inteiro é o link; o botão é a indicação visível de para onde ele leva */}
        <span className="home-poster-cta">
          {game.cta}
          <i aria-hidden>→</i>
        </span>
      </span>
    </a>
  )
  if (!game.extra) return poster
  // atalho extra (ex.: o otimizador do ZZZ) como link irmão do banner, posto por cima dele na linha do botão de
  // entrada: link dentro de link não é permitido
  return (
    <div className={`home-poster-wrap home-poster-wrap-${game.id}`}>
      {poster}
      <a className="home-poster-extra" href={game.extra.href}>
        {game.extra.label}
        <i aria-hidden>↗</i>
      </a>
    </div>
  )
}

/** Nome curto da ferramenta no atalho: sem o jogo, que já aparece no selo ("Agentes de Zenless Zone Zero" -> "Agentes"). */
export function shortToolName(title: string): string {
  return title.replace(/ \([^)]*\)$/, '').replace(/ de (Zenless Zone Zero|Silver Palace|Arknights: Endfield|Genshin Impact|Honkai: Star Rail)$/, '')
}

/** Selo de lançamento no banner de um jogo que ainda vai sair: a data e quantos dias faltam. */
function LaunchBadge({ iso }: { iso: string }) {
  const days = daysUntil(iso)
  return (
    <span className="home-launch" title={`Lançamento em ${longDate(iso)}`}>
      <b>{days > 0 ? `Lança em ${shortDate(iso)}` : days === 0 ? 'Lança hoje' : `Lançado em ${shortDate(iso)}`}</b>{' '}
      {days > 0 && <span>{countdown(days)}</span>}
    </span>
  )
}

/** Marca do Helper: o brilho de quatro pontas que todo gacha mostra quando sai algo raro. */
/**
 * Abertura do Helper na primeira visita da sessão: a estrela se desenha, o nome aparece e três cortinas nas cores dos
 * jogos (ZZZ, Silver Palace, Endfield) passam pela tela, uma depois da outra, revelando a página. Clicar pula.
 */
function HomeBoot({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="home-boot" aria-hidden onClick={onSkip}>
      <div className="home-boot-in">
        <HelperMark />
        <b>Helper</b>
        <div className="home-boot-icons">
          {GAMES.map((g, i) => (
            <img key={g.id} src={g.icon} alt="" width={34} height={34} style={{ '--i': i } as CSSProperties} />
          ))}
        </div>
        <small>{GAMES.map((g) => g.short).join(' · ')}</small>
      </div>
      {GAMES.map((g, i) => (
        <span key={g.id} className="home-boot-curtain" style={{ '--c': g.accent, '--i': i } as CSSProperties} />
      ))}
    </div>
  )
}

/**
 * Cartazes dos jogos que inclinam em 3D seguindo o mouse, com um brilho onde o ponteiro está (só mouse; no toque e com
 * "reduzir movimento" ficam parados). Um ouvinte só, no contêiner, para todos os cartazes.
 */
function usePosterTilt(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    let last: HTMLElement | null = null
    const reset = (p: HTMLElement | null) => {
      if (!p) return
      p.style.removeProperty('--rx')
      p.style.removeProperty('--ry')
      p.classList.remove('is-tilt')
    }
    const move = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      const p = target.closest('.home-poster-extra') ? null : target.closest<HTMLElement>('.home-poster')
      if (p !== last) {
        reset(last)
        last = p
      }
      if (!p) return
      const r = p.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        p.classList.add('is-tilt')
        p.style.setProperty('--rx', `${((0.5 - y) * 6).toFixed(2)}deg`)
        p.style.setProperty('--ry', `${((x - 0.5) * 8).toFixed(2)}deg`)
        p.style.setProperty('--px', `${(x * 100).toFixed(1)}%`)
        p.style.setProperty('--py', `${(y * 100).toFixed(1)}%`)
      })
    }
    const leave = () => {
      cancelAnimationFrame(raf)
      reset(last)
      last = null
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [root])
}

export function HelperMark() {
  const id = useId()
  return (
    <svg className="helper-mark" viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id={`${id}-g`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7cb8ff" />
          <stop offset="0.5" stopColor="#c39bff" />
          <stop offset="1" stopColor="#ffd06b" />
        </linearGradient>
      </defs>
      <path d="M16 1.5c1.2 7.4 4.9 12.1 14.5 14.5C20.9 18.4 17.2 23.1 16 30.5 14.8 23.1 11.1 18.4 1.5 16 11.1 13.6 14.8 8.9 16 1.5Z" fill={`url(#${id}-g)`} />
    </svg>
  )
}
