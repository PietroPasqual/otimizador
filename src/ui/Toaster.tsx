import { useEffect, useState } from 'react'

export interface Toast {
  id: number
  kind: 'ok' | 'error'
  text: string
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
export function toast(kind: Toast['kind'], text: string) {
  const id = nextId++
  toasts = [...toasts.slice(-2), { id, kind, text }]
  emit()
  setTimeout(() => dismiss(id), kind === 'error' ? 9000 : 5500)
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
        <button key={t.id} type="button" className={`toast toast-${t.kind}`} onClick={() => dismiss(t.id)} title="Fechar aviso">
          <b aria-hidden>{t.kind === 'error' ? '!' : '✓'}</b>
          <span>
            <strong>{t.kind === 'error' ? 'Não deu certo' : 'Pronto'}</strong>
            {t.text}
          </span>
        </button>
      ))}
    </div>
  )
}
