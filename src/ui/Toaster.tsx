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

const timers = new Map<number, { handle: ReturnType<typeof setTimeout> | null; remaining: number; startedAt: number }>()

const clearTimer = (id: number) => {
  const entry = timers.get(id)
  if (entry?.handle) clearTimeout(entry.handle)
  timers.delete(id)
}

const dismiss = (id: number) => {
  clearTimer(id)
  toasts = toasts.filter((t) => t.id !== id)
  emit()
}

const scheduleTimer = (id: number, ms: number) => {
  const startedAt = Date.now()
  const handle = setTimeout(() => dismiss(id), ms)
  timers.set(id, { handle, remaining: ms, startedAt })
}

const pauseToast = (id: number) => {
  const entry = timers.get(id)
  if (!entry || !entry.handle) return
  clearTimeout(entry.handle)
  const elapsed = Date.now() - entry.startedAt
  timers.set(id, { handle: null, remaining: Math.max(1200, entry.remaining - elapsed), startedAt: entry.startedAt })
}

const resumeToast = (id: number) => {
  const entry = timers.get(id)
  if (!entry || entry.handle) return
  scheduleTimer(id, entry.remaining)
}

/** Aviso rápido no canto da tela (importação concluída, erro do UID...). Some sozinho; erros ficam mais tempo. */
export function toast(kind: Toast['kind'], text: string, action?: Toast['action']) {
  const id = nextId++
  for (const old of toasts.slice(0, -2)) clearTimer(old.id)
  toasts = [...toasts.slice(-2), { id, kind, text, action }]
  emit()
  // com botão, o aviso fica mais tempo para dar tempo de clicar
  scheduleTimer(id, action ? 10000 : kind === 'error' ? 9000 : 5500)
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
        <div
          key={t.id}
          className={`toast toast-${t.kind}`}
          role={t.kind === 'error' ? 'alert' : undefined}
          onMouseEnter={() => pauseToast(t.id)}
          onMouseLeave={() => resumeToast(t.id)}
          onFocus={() => pauseToast(t.id)}
          onBlur={() => resumeToast(t.id)}
        >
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
