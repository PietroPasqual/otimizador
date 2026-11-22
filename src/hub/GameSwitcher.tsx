import { type SyntheticEvent, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { GAME_BY_ID, GAMES } from './games'

/**
 * Seletor rápido de jogos: um botão que abre um menu pequeno com a página inicial, cada jogo e o otimizador do ZZZ,
 * para pular de um jogo para outro sem passar pela página inicial. Usa o popover nativo do navegador (fecha com Esc
 * ou clicando fora). O visual do menu segue o tema do jogo aberto (hub.css, pelos atributos do body).
 */
export function GameSwitcher({ className = '', label = 'Todos os jogos', current }: { className?: string; label?: string; current?: string }) {
  const id = useId().replace(/:/g, '')
  const menuId = `jogos-${id}`
  const btnRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const close = () => document.getElementById(menuId)?.hidePopover?.()
  // ao abrir, o menu se posiciona pelo botão: logo abaixo dele (ou acima, se faltar espaço) e sempre dentro da tela
  const place = (e: SyntheticEvent<HTMLDivElement>) => {
    const menu = e.currentTarget
    const isOpen = menu.matches(':popover-open')
    setOpen(isOpen)
    const btn = btnRef.current
    if (!btn || !isOpen) return
    const b = btn.getBoundingClientRect()
    const m = menu.getBoundingClientRect()
    const gap = 8
    const vw = document.documentElement.clientWidth
    const below = b.bottom + gap + m.height <= window.innerHeight
    const top = below ? b.bottom + gap : Math.max(gap, b.top - gap - m.height)
    const left = Math.min(Math.max(16, b.left), vw - m.width - 16)
    menu.style.top = `${Math.round(top)}px`
    menu.style.left = `${Math.round(left)}px`
  }
  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={`game-switch-btn ${className}`}
        popoverTarget={menuId}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {label}
        <span className="game-switch-caret" aria-hidden>
          ▾
        </span>
      </button>
      {/* o menu vai direto no body (portal): dentro do cabeçalho de cada jogo ele herdaria as regras dos links e
          listas de lá (no Silver Palace, o menu do brasão; no Endfield, a barra lateral) */}
      {createPortal(
        <div id={menuId} popover="auto" className="game-switch" onToggle={place}>
          <p className="game-switch-title">Ir para</p>
          <ul>
            <li>
              <a href="#/" onClick={close}>
                <span className="game-switch-dot game-switch-dot-home" aria-hidden />
                Página inicial
              </a>
            </li>
            {GAMES.map((g) => (
              <li key={g.id}>
                <a href={g.href} onClick={close} aria-current={current === g.id ? 'page' : undefined}>
                  <img className="game-switch-ico" src={g.icon} alt="" width={20} height={20} decoding="async" />
                  {g.name}
                </a>
              </li>
            ))}
            <li>
              <a href="#/otimizar" onClick={close}>
                <img className="game-switch-ico" src={GAME_BY_ID.zzz.icon} alt="" width={20} height={20} decoding="async" />
                Otimizador de builds (ZZZ)
              </a>
            </li>
          </ul>
        </div>,
        document.body,
      )}
    </>
  )
}
