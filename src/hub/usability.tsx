import { type RefObject, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './motion'

/*
 * Peças de usabilidade comuns às páginas de Genshin Impact e Honkai: Star Rail: marcadores da ficha que ficam presos
 * abaixo do cabeçalho e mostram a seção em que você está, filtros que recolhem no celular, botão de voltar ao topo e
 * atalhos de teclado (← → entre personagens, / para buscar na lista). O visual fica no CSS de cada jogo; aqui só o
 * comportamento. Tudo funciona sem animação quando o sistema pede "reduzir movimento".
 */

const smooth = (): ScrollBehavior => (prefersReducedMotion() ? 'auto' : 'smooth')

/** O usuário está digitando (campo de texto, seleção ou área editável)? Atalhos de tecla nunca disparam nesse caso. */
const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))

/**
 * Grava em `root` a variável `--head-vis`: onde termina, na tela, o cabeçalho fixo do jogo (no celular ele recolhe ao
 * rolar e deixa só a faixa de abas). Barras presas abaixo dele (marcadores da ficha, filtros) usam `top: var(--head-vis)`.
 */
export function useHeadOffset(root: RefObject<HTMLElement | null>, top: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const r = root.current
    const t = top.current
    if (!r || !t) return
    let raf = 0
    const sync = () => {
      raf = 0
      const tuck = t.classList.contains('is-tucked') ? Number.parseFloat(t.style.getPropertyValue('--tuck')) || 0 : 0
      r.style.setProperty('--head-vis', `${Math.max(0, Math.round(t.offsetHeight + tuck))}px`)
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(sync)
    }
    sync()
    const mo = new MutationObserver(queue)
    mo.observe(t, { attributes: true, attributeFilter: ['class', 'style'] })
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(queue)
    ro?.observe(t)
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(raf)
      mo.disconnect()
      ro?.disconnect()
      window.removeEventListener('resize', queue)
    }
  }, [root, top])
}

/** Altura atual da parte visível do cabeçalho (lida da variável gravada por `useHeadOffset`). */
function headVisible(from: Element | null): number {
  const host = from?.closest<HTMLElement>('[style*="--head-vis"]')
  return host ? Number.parseFloat(host.style.getPropertyValue('--head-vis')) || 0 : 0
}

/**
 * Seção da ficha em que a pessoa está: a última cujo topo já passou do primeiro terço da tela (nunca acima das barras
 * presas). No fim da página vale a última seção, mesmo que ela seja curta demais para chegar à linha.
 */
export function useScrollSpy(ids: readonly string[], anchor: RefObject<HTMLElement | null>): string | null {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join('|')
  useEffect(() => {
    const list = key.split('|')
    let raf = 0
    const measure = () => {
      raf = 0
      const bar = anchor.current
      // a seção vale quando o título passa do primeiro terço da tela (ou da barra presa, se ela for mais baixa)
      const line = Math.max(headVisible(bar) + (bar?.offsetHeight ?? 0) + 24, window.innerHeight * 0.34)
      let cur: string | null = null
      for (const id of list) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) cur = id
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atEnd && cur) cur = list[list.length - 1]
      setActive(cur)
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [key, anchor])
  return active
}

/**
 * Na barra de marcadores: mantém o marcador ativo visível (rolando só a barra, nunca a página) e grava `--ind-x` e
 * `--ind-w` na barra para o indicador que desliza até ele. Sem marcador ativo, o indicador some (`data-ind="off"`).
 */
export function useActiveStrip(nav: RefObject<HTMLElement | null>, active: string | null) {
  useEffect(() => {
    const bar = nav.current
    if (!bar) return
    const place = () => {
      const link = active ? bar.querySelector<HTMLElement>(`[data-target="${active}"]`) : null
      if (!link) {
        bar.dataset.ind = 'off'
        return
      }
      bar.dataset.ind = 'on'
      bar.style.setProperty('--ind-x', `${link.offsetLeft}px`)
      bar.style.setProperty('--ind-w', `${link.offsetWidth}px`)
      if (bar.scrollWidth > bar.clientWidth + 2) {
        const left = link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2
        bar.scrollTo({ left: Math.max(0, left), behavior: smooth() })
      }
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [nav, active])
}

/** Rola até a seção `id`, descontando as barras presas no topo; devolve o foco ao título para quem usa teclado. */
export function jumpToSection(e: { preventDefault(): void }, id: string, bar?: HTMLElement | null) {
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  const y = el.getBoundingClientRect().top + window.scrollY - headVisible(bar ?? el) - (bar?.offsetHeight ?? 0) - 12
  window.scrollTo({ top: Math.max(0, y), behavior: smooth() })
  // realce curto na seção de destino (o CSS de cada jogo desenha o brilho em `.is-jumped`)
  el.classList.remove('is-jumped')
  void el.offsetWidth
  el.classList.add('is-jumped')
  el.addEventListener('animationend', () => el.classList.remove('is-jumped'), { once: true })
  const heading = el.matches('h2, h3') ? el : el.querySelector<HTMLElement>('h2, h3')
  if (heading) {
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
  }
}

/** ← e → trocam de personagem na ficha (sem modificadores e fora de campos de texto). */
export function useArrowNav(prevHref: string, nextHref: string) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || isTyping(e.target)) return
      if (document.querySelector('[role="dialog"][aria-modal="true"], dialog[open]')) return
      if (e.key === 'ArrowLeft') window.location.hash = prevHref.replace(/^#/, '')
      else if (e.key === 'ArrowRight') window.location.hash = nextHref.replace(/^#/, '')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prevHref, nextHref])
}

/** `/` foca a busca da lista (como nos sites de referência); Esc dentro dela limpa o texto. */
export function useSlashFocus(input: RefObject<HTMLInputElement | null>) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return
      const el = input.current
      if (!el) return
      e.preventDefault()
      el.focus()
      el.select()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [input])
}

/**
 * Depois de trocar um filtro, se a lista já começou acima da barra de filtros presa (a pessoa rolou para baixo), volta
 * para o começo dos resultados; assim ela vê o efeito do filtro em vez de cair no meio da lista.
 */
export function useResultsReturn(results: RefObject<HTMLElement | null>, bar: RefObject<HTMLElement | null>, key: string) {
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const el = results.current
    if (!el) return
    const offset = headVisible(el) + (bar.current?.offsetHeight ?? 0) + 12
    const top = el.getBoundingClientRect().top
    if (top < offset) window.scrollTo({ top: Math.max(0, top + window.scrollY - offset), behavior: smooth() })
  }, [key, results, bar])
}

/** Botão flutuante de voltar ao topo: aparece depois de pouco mais de uma tela de rolagem. */
export function BackToTop({ className, label = 'Voltar ao topo' }: { className: string; label?: string }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      setShow(window.scrollY > window.innerHeight * 1.2)
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', queue, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', queue)
    }
  }, [])
  return (
    <button
      type="button"
      className={className}
      data-show={show ? 'on' : 'off'}
      aria-label={label}
      title={label}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: smooth() })
        document.querySelector<HTMLElement>('main[tabindex="-1"]')?.focus({ preventScroll: true })
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
        <path d="M12 5l-7 7m7-7l7 7M12 5v14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
