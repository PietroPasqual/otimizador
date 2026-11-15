import { useEffect, useState } from 'react'

export interface Toast {
  id: number
  kind: 'ok' | 'error'
  text: string
  /** Botão opcional no aviso (ex.: Desfazer). */
  action?: { label: string; run: () => void }
}

let nextId = 1
let toasts: Toast[] = []
const listeners = new Set<(list: Toast[]) => void>()
const emit = () => listeners.forEach((fn) => fn(toasts))

const dismiss = (id: number) => {
  toasts = toasts.filter((t) => t.id !== id)
  emit()
}

/** Aviso rápido no canto da tela (importação concluída, erro do UID...). Some sozinho; erros ficam mais tempo. */
export function toast(kind: Toast['kind'], text: string, action?: Toast['action']) {
  const id = nextId++
  toasts = [...toasts.slice(-2), { id, kind, text, action }]
  emit()
  // com botão, o aviso fica mais tempo para dar tempo de clicar
  setTimeout(() => dismiss(id), action ? 10000 : kind === 'error' ? 9000 : 5500)
}

export function Toaster() {
  const [list, setList] = useState(toasts)
  useEffect(() => {
    listeners.add(setList)
    return () => {
      listeners.delete(setList)
    }
  }, [])
  return (
    <div className="toaster" role="status" aria-live="polite">
      {list.map((t) => (
        <div key={t.id} className={`toast toast-${t.kind}`}>
          <b aria-hidden>{t.kind === 'error' ? '!' : '✓'}</b>
          <span>
            <strong>{t.kind === 'error' ? 'Não deu certo' : 'Pronto'}</strong>
            {t.text}
          </span>
          <span className="toast-actions">
            {t.action && (
              <button
                type="button"
                className="toast-act"
                onClick={() => {
                  t.action!.run()
                  dismiss(t.id)
                }}
              >
                {t.action.label}
              </button>
            )}
            <button type="button" className="toast-x" onClick={() => dismiss(t.id)} aria-label="Fechar aviso">
              ✕
            </button>
          </span>
        </div>
      ))}
    </div>
  )
}
