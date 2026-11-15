import { useEffect, useRef, useState } from 'react'

export interface Channel {
  /** id do painel (o elemento na página é `ch-<id>`) */
  id: string
  label: string
  /** só aparece quando os resultados ficam abaixo da configuração (uma coluna) */
  narrowOnly?: boolean
}

/** Abre (se estiver recolhido) e rola até um painel do otimizador. */
export function goToChannel(id: string) {
  window.dispatchEvent(new CustomEvent('fold-open', { detail: id }))
  // espera o painel abrir para rolar até a posição certa
  requestAnimationFrame(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`ch-${id}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  })
}

/**
 * Seletor de canais do otimizador: uma fileira de botões de TV (CH 01, CH 02...) presa sob a barra de topo.
 * Pula direto para cada painel e marca em qual a página está.
 */
export function ChannelNav({ channels, status, variant = 'bar' }: { channels: Channel[]; status?: string; variant?: 'bar' | 'side' }) {
  const [active, setActive] = useState(channels[0]?.id)
  const navRef = useRef<HTMLElement & HTMLUListElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      // a fileira fica presa no topo (celular): o painel atual é o que passou da borda de baixo dela; no menu lateral, o topo da tela
      const navBottom = variant === 'bar' ? (navRef.current?.getBoundingClientRect().bottom ?? 0) : 0
      const narrow = window.matchMedia('(max-width: 980px)').matches
      let current = channels[0]?.id
      for (const ch of channels) {
        if (ch.narrowOnly && !narrow) continue
        const el = document.getElementById(`ch-${ch.id}`)
        if (el && el.getBoundingClientRect().top - navBottom <= 24) current = ch.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [channels, variant])

  // no celular a fileira rola de lado: mantém o canal atual à vista
  useEffect(() => {
    const nav = navRef.current
    const btn = nav?.querySelector<HTMLElement>('[aria-current="true"]')
    const list = nav?.querySelector<HTMLElement>('.chnav-list')
    if (!btn || !list || !list.contains(btn)) return
    // rola só o necessário para o botão caber inteiro, com uma folga para mostrar que há vizinhos
    const start = btn.offsetLeft
    const end = start + btn.offsetWidth
    let left = list.scrollLeft
    if (start - 28 < left) left = start - 28
    else if (end + 28 > left + list.clientWidth) left = end + 28 - list.clientWidth
    if (left !== list.scrollLeft) list.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [active])

  const panels = channels.filter((ch) => !ch.narrowOnly)
  const outs = channels.filter((ch) => ch.narrowOnly)
  if (variant === 'side') {
    // subitens do menu lateral (computador): os painéis da configuração; o resultado já fica sempre à vista ao lado
    return (
      <ul className="snav-sub" ref={navRef as React.RefObject<HTMLUListElement>} aria-label="Painéis do otimizador">
        {panels.map((ch, i) => (
          <li key={ch.id}>
            <button type="button" aria-current={active === ch.id ? 'true' : undefined} onClick={() => goToChannel(ch.id)}>
              <b aria-hidden>CH {String(i + 1).padStart(2, '0')}</b>
              {ch.label}
            </button>
          </li>
        ))}
      </ul>
    )
  }
  return (
    <nav className="chnav" ref={navRef} aria-label="Painéis do otimizador">
      <span className="chnav-tag" aria-hidden>
        CH
      </span>
      <div className="chnav-list">
        {panels.map((ch, i) => (
          <button key={ch.id} type="button" aria-current={active === ch.id ? 'true' : undefined} onClick={() => goToChannel(ch.id)}>
            <b aria-hidden>{String(i + 1).padStart(2, '0')}</b>
            {ch.label}
          </button>
        ))}
      </div>
      {outs.map((ch) => (
        <button key={ch.id} type="button" className="chnav-out" aria-current={active === ch.id ? 'true' : undefined} onClick={() => goToChannel(ch.id)}>
          <b aria-hidden>▶</b>
          {ch.label}
          {status && <small>{status}</small>}
        </button>
      ))}
    </nav>
  )
}
