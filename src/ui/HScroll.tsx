import { type ReactNode, useEffect, useRef } from 'react'

/**
 * Caixa com rolagem lateral que escurece a borda do lado onde ainda há conteúdo (tabelas largas): sem isso, a
 * última coluna cortada parecia um erro de layout em vez de "role para ver mais".
 */
export function HScroll({ className, children, fadeLeft = true }: { className: string; children: ReactNode; fadeLeft?: boolean }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const o = outer.current
    const el = inner.current
    if (!o || !el) return
    let frame = 0
    const update = () => {
      frame = 0
      const max = el.scrollWidth - el.clientWidth
      o.dataset.left = fadeLeft && el.scrollLeft > 2 ? '1' : '0'
      o.dataset.right = max - el.scrollLeft > 2 ? '1' : '0'
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    el.addEventListener('scroll', schedule, { passive: true })
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
    ro?.observe(el)
    if (el.firstElementChild) ro?.observe(el.firstElementChild)
    return () => {
      el.removeEventListener('scroll', schedule)
      ro?.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [fadeLeft])
  return (
    <div className="hscroll" ref={outer}>
      <div className={className} ref={inner}>
        {children}
      </div>
    </div>
  )
}
