import { useEffect, useRef } from 'react'

const KEYS: [string[], string][] = [
  [['Ctrl', 'K'], 'Abre a busca global em qualquer página (ou /)'],
  [['?'], 'Abre esta lista de atalhos'],
  [['Ctrl', 'B'], 'Fecha e abre o menu lateral'],
  [['Ctrl', 'Enter'], 'Roda a busca no otimizador'],
  [['←', '→'], 'Troca de agente em Avaliar builds'],
  [['Esc'], 'Fecha janelas e o disco escolhido na aba Discos'],
  [['Alt', '1 2 3'], 'Vai para Avaliar builds, Otimizar e Discos'],
]

/** Janela com os atalhos de teclado; abre com "?" ou pelo botão do menu. */
export function Shortcuts({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} className="we-dialog shortcuts" aria-label="Atalhos de teclado" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="we-panel">
        <div className="we-head">
          <h2>Atalhos</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar">
            ✕
          </button>
        </div>
        <ul className="kbd-list">
          {KEYS.map(([keys, what]) => (
            <li key={what}>
              <span>
                {keys.map((k) => (
                  <kbd key={k}>{k}</kbd>
                ))}
              </span>
              {what}
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}

/** Abre os atalhos com "?" (fora de campos de texto e de modais abertos). */
export function useShortcutsKey(open: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '?' || e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t?.closest('input, select, textarea, [contenteditable]')) return
      if (document.querySelector('dialog[open]')) return
      e.preventDefault()
      open()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
}
