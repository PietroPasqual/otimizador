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
  '.hub-page > :not(section, article)',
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

    const io = new IntersectionObserver(
      (entries) => {
        let n = 0
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const t = e.target as HTMLElement
          t.style.setProperty('--rv-d', `${Math.min(n, MAX_STAGGER) * STEP_MS}ms`)
          t.classList.add('is-in')
          io.unobserve(t)
          n++
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
    )

    const seen = new WeakSet<Element>()
    const scan = (scope: ParentNode) => {
      scope.querySelectorAll(selector).forEach((t) => {
        if (seen.has(t) || (skip && t.matches(skip))) return
        seen.add(t)
        t.classList.add(cls)
        io.observe(t)
      })
    }
    scan(el)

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
