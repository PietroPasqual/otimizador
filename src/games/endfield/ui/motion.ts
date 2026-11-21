import { type RefObject, useEffect, useState } from 'react'

/*
 * Movimento das páginas de Endfield, no ritmo do site oficial: os blocos sobem e aparecem quando entram na tela (em
 * cascata, um depois do outro), e na primeira visita da sessão há a tela de abertura do terminal. Tudo respeita
 * "reduzir movimento" do sistema; sem JS ou sem IntersectionObserver o conteúdo só aparece parado.
 */

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** O que sobe ao entrar na tela: cabeçalhos de seção e cada item das grades e listas. */
const REVEAL = [
  '.ef-hud',
  '.ef-h2',
  '.ef-lead',
  '.ef-scene',
  '.ef-filters',
  '.ef-grid > li',
  '.ef-elements > li',
  '.ef-guides > li',
  '.ef-teams > *',
  '.ef-panel',
  '.ef-builder',
  '.ef-guide-sec > *',
  '.ef-toc',
  '.ef-pager',
  '.ef-weapons-catalog > *',
  '.ef-showcase-sets > *',
  '.ef-showcase-wtypes > *',
  '.ef-fac-onboard',
  '.ef-fac-modes > *',
  '.ef-fac-pane > *',
  '.ef-mapdiff-card',
  '.ef-schemval-card',
].join(',')

/** Itens que nunca sobem: a abertura e o topo da ficha têm a entrada própria, e o miolo dos painéis sobe junto com eles. */
const SKIP = '.ef-hero *, .ef-op-head *, .ef-panel *, .ef-builder *'

const MAX_STAGGER = 7
const STEP_MS = 55

/**
 * Faz os blocos de `root` subirem quando entram na tela. Novos blocos (filtro da lista, aba trocada) também entram,
 * via MutationObserver. `key` reinicia a contagem da cascata a cada página.
 */
export function useReveal(root: RefObject<HTMLElement | null>, key: string) {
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
      scope.querySelectorAll(REVEAL).forEach((t) => {
        if (seen.has(t) || t.matches(SKIP)) return
        seen.add(t)
        t.classList.add('ef-rv')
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
  }, [root, key])
}

const BOOT_KEY = 'ef:boot'

/** Tela de abertura: só na primeira visita da sessão, e nunca com "reduzir movimento". */
export function useBoot(): [boolean, () => void] {
  const [on, setOn] = useState(() => {
    if (prefersReducedMotion()) return false
    try {
      return sessionStorage.getItem(BOOT_KEY) !== '1'
    } catch {
      return false
    }
  })
  useEffect(() => {
    if (!on) return
    try {
      sessionStorage.setItem(BOOT_KEY, '1')
    } catch {
      /* sem armazenamento: a abertura volta na próxima visita, e tudo bem */
    }
    const t = window.setTimeout(() => setOn(false), 1650)
    return () => window.clearTimeout(t)
  }, [on])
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
 * Celular: a faixa do topo (logo, busca) recolhe ao rolar para baixo e volta ao rolar para cima; o menu de abas fica
 * sempre à vista. `--tuck` é quanto subir (a altura da faixa de cima, medida).
 */
export function useTuckHeader(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(max-width: 900px)')
    let last = window.scrollY
    let tucked = false
    let raf = 0
    const set = (v: boolean) => {
      if (v === tucked) return
      tucked = v
      el.classList.toggle('is-tucked', v)
    }
    const measure = () => {
      const nav = el.querySelector<HTMLElement>('.ef-nav')
      if (nav) el.style.setProperty('--tuck', `${-nav.offsetTop}px`)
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
  }, [ref])
}
