import { type RefObject, useEffect, useState } from 'react'

/*
 * Movimento comum às páginas do Helper (início, ZZZ, Silver Palace e Endfield): blocos que sobem e aparecem quando
 * entram na tela (em cascata), cabeçalho que recolhe ao rolar no celular, paralaxe leve do mouse e a tela de abertura.
 * Cada jogo escolhe o que sobe e dá o próprio visual em CSS (motion.css traz o básico). Tudo respeita "reduzir
 * movimento" do sistema; sem JS ou sem IntersectionObserver o conteúdo só aparece parado.
 */

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * O que sobe por padrão, dentro de `.hub-page` (o invólucro de cada página): os blocos de cada seção e cada item das
 * listas com classe (grades de cartões, guias, times). Um jogo pode passar a própria lista.
 */
export const DEFAULT_REVEAL = [
  '.hub-page > :not(section, article, ul, ol)',
  '.hub-page > :is(section, article) > :not(ul, ol)',
  '.hub-page :is(ul, ol)[class] > li',
].join(',')

export type RevealOptions = {
  /** seletor dos blocos que sobem */
  selector?: string
  /** blocos que nunca sobem (aberturas com entrada própria, listas enormes) */
  skip?: string
  /** classe que marca o bloco (o CSS esconde até ganhar `is-in`) */
  cls?: string
}

const MAX_STAGGER = 7
const STEP_MS = 55

/**
 * Faz os blocos de `root` subirem quando entram na tela. Novos blocos (filtro da lista, aba trocada) também entram,
 * via MutationObserver. `key` reinicia a contagem da cascata a cada página.
 */
export function useReveal(root: RefObject<HTMLElement | null>, key: string, { selector = DEFAULT_REVEAL, skip, cls = 'hub-rv' }: RevealOptions = {}) {
  useEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return

    const pending = new Set<HTMLElement>()
    const reveal = (t: HTMLElement, idx: number) => {
      if (!pending.delete(t)) return
      t.style.setProperty('--rv-d', `${Math.min(idx, MAX_STAGGER) * STEP_MS}ms`)
      t.classList.add('is-in')
      io.unobserve(t)
    }

    const io = new IntersectionObserver(
      (entries) => {
        let n = 0
        for (const e of entries) {
          if (!e.isIntersecting && e.boundingClientRect.top >= window.innerHeight) continue
          reveal(e.target as HTMLElement, n++)
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
    )

    const seen = new WeakSet<Element>()
    const scan = (scope: ParentNode) => {
      scope.querySelectorAll(selector).forEach((node) => {
        if (seen.has(node) || (skip && node.matches(skip))) return
        seen.add(node)
        const t = node as HTMLElement
        t.classList.add(cls)
        pending.add(t)
        io.observe(t)
      })
    }
    scan(el)

    let scrollRaf = 0
    const onScroll = () => {
      if (!pending.size || scrollRaf) return
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0
        const limit = window.innerHeight * 0.96
        let n = 0
        for (const t of pending) {
          if (t.getBoundingClientRect().top < limit) reveal(t, n++)
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    let queued = false
    const mo = new MutationObserver(() => {
      if (queued) return
      queued = true
      requestAnimationFrame(() => {
        queued = false
        scan(el)
      })
    })
    mo.observe(el, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(scrollRaf)
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
      mo.disconnect()
    }
  }, [root, key, selector, skip, cls])
}

/** Tela de abertura: só na primeira visita da sessão (por `storageKey`), e nunca com "reduzir movimento". */
export function useBoot(storageKey: string, ms = 1650): [boolean, () => void] {
  const [on, setOn] = useState(() => {
    if (prefersReducedMotion()) return false
    try {
      return sessionStorage.getItem(storageKey) !== '1'
    } catch {
      return false
    }
  })
  useEffect(() => {
    if (!on) return
    try {
      sessionStorage.setItem(storageKey, '1')
    } catch {
      /* sem armazenamento: a abertura volta na próxima visita, e tudo bem */
    }
    const t = window.setTimeout(() => setOn(false), ms)
    return () => window.clearTimeout(t)
  }, [on, storageKey, ms])
  return [on, () => setOn(false)]
}

/** Leve paralaxe do ponteiro num bloco (só mouse, nunca toque): grava --mx/--my entre -1 e 1. */
export function usePointerTilt(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width) * 2 - 1
      const y = ((e.clientY - r.top) / r.height) * 2 - 1
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', x.toFixed(3))
        el.style.setProperty('--my', y.toFixed(3))
      })
    }
    const leave = () => {
      cancelAnimationFrame(raf)
      el.style.setProperty('--mx', '0')
      el.style.setProperty('--my', '0')
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [ref])
}

/**
 * Celular: a parte de cima do cabeçalho (logo, busca) recolhe ao rolar para baixo e volta ao rolar para cima; o menu
 * de abas (`navSelector`) fica sempre à vista. `--tuck` é quanto subir (a distância até o menu, medida). O cabeçalho
 * precisa ser `position: sticky` no CSS do jogo; a classe `is-tucked` faz o resto.
 */
export function useTuckHeader(ref: RefObject<HTMLElement | null>, navSelector: string, maxWidth = 900) {
  useEffect(() => {
    const el = ref.current
    if (!el || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia(`(max-width: ${maxWidth}px)`)
    let last = window.scrollY
    let tucked = false
    let raf = 0
    const set = (v: boolean) => {
      if (v === tucked) return
      tucked = v
      el.classList.toggle('is-tucked', v)
    }
    const measure = () => {
      const nav = el.querySelector<HTMLElement>(navSelector)
      if (nav) el.style.setProperty('--tuck', `${-(nav.getBoundingClientRect().top - el.getBoundingClientRect().top)}px`)
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        if (!mq.matches || y < 90) set(false)
        else if (y > last + 6) set(true)
        else if (y < last - 6) set(false)
        last = y
      })
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      el.classList.remove('is-tucked')
    }
  }, [ref, navSelector, maxWidth])
}

/**
 * Grava `--scroll-y` (px) e `--scroll-p` (0..1) no `:root` durante a rolagem, alimentando efeitos
 * scroll-driven (paralaxe, barra de progresso e transições contínuas) mesmo sem `animation-timeline: scroll()`.
 */
export function useScrollDrive() {
  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return
    const doc = document.documentElement
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = Math.max(doc.scrollHeight - window.innerHeight, 1)
      const p = Math.min(Math.max(y / max, 0), 1)
      doc.style.setProperty('--scroll-y', `${y.toFixed(1)}px`)
      doc.style.setProperty('--scroll-p', p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}

/**
 * Rastreia o cursor dentro dos elementos correspondentes a `selector` dentro de `root` (só ponteiro fino)
 * e grava `--sx` e `--sy` para o brilho radial (spotlight) inspirado em Scrolltide.
 */
export function useSpotlight(root: RefObject<HTMLElement | null>, selector: string) {
  useEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion() || typeof window.matchMedia !== 'function' || !window.matchMedia('(pointer: fine)').matches) {
      return
    }
    let active: HTMLElement | null = null
    let raf = 0
    const onMove = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>(selector)
      if (!target || !el.contains(target)) {
        if (active) {
          active.style.removeProperty('--sx')
          active.style.removeProperty('--sy')
          active = null
        }
        return
      }
      active = target
      const rect = target.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        target.style.setProperty('--sx', `${x.toFixed(1)}px`)
        target.style.setProperty('--sy', `${y.toFixed(1)}px`)
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(raf)
      if (active) {
        active.style.removeProperty('--sx')
        active.style.removeProperty('--sy')
        active = null
      }
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [root, selector])
}

