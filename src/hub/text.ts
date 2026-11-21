/** Normaliza texto para busca tolerante a acentos, maiúsculas e ligaduras (ex.: Æthertech -> aethertech). */
export function normSearch(s: string): string {
  return s
    .replace(/[Ææ]/g, 'ae')
    .replace(/[Œœ]/g, 'oe')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

/** Verifica se o usuário pediu redução de animações no sistema operacional. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
}

/** Rola até o topo da página respeitando prefers-reduced-motion. */
export function scrollToTop(): void {
  if (typeof window === 'undefined') return
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

/**
 * Move foco e rolagem para o container principal sem alterar window.location.hash
 * (evita que o roteador por hash interprete `#main-content` como rota de jogo).
 */
export function focusMainContent(id: string): void {
  if (typeof document === 'undefined') return
  const el = document.getElementById(id)
  if (!el) return
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
}

const PREFILL_KEY = 'helper:prefill-search'

/** Salva um termo de filtro temporário para preencher o campo de busca ao abrir um catálogo via busca global. */
export function setPrefillSearch(route: string, query: string): void {
  try {
    sessionStorage.setItem(PREFILL_KEY, JSON.stringify({ route, query }))
  } catch {
    /* sem armazenamento */
  }
}

/** Consome o termo salvo pela busca global se corresponder à rota atual. */
export function takePrefillSearch(route: string): string | null {
  try {
    const raw = sessionStorage.getItem(PREFILL_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { route?: string; query?: string }
    if (parsed.route !== route || !parsed.query) return null
    sessionStorage.removeItem(PREFILL_KEY)
    return parsed.query
  } catch {
    return null
  }
}

export interface RichToken {
  kind: 'text' | 'strong' | 'em' | 'code' | 'link'
  value: string
  href?: string
}

/** Separa marcações inline simples (**negrito**, *itálico*, `fórmula/código` e [[rótulo|#/rota]]) usadas nos guias dos três jogos. */
export function parseRichTokens(text: string): RichToken[] {
  if (!text.includes('*') && !text.includes('`') && !text.includes('[[')) return [{ kind: 'text', value: text }]
  const tokens: RichToken[] = []
  const re = /\[\[([^|\]]+)\|(#\/[^\]]+)\]\]|\*\*(.+?)\*\*|`([^`]+)`|\*([^*\s](?:[^*]*?[^*\s])?)\*/g
  let last = 0
  for (const m of text.matchAll(re)) {
    const idx = m.index ?? 0
    if (idx > last) tokens.push({ kind: 'text', value: text.slice(last, idx) })
    if (m[1] !== undefined && m[2] !== undefined) tokens.push({ kind: 'link', value: m[1], href: m[2] })
    else if (m[3] !== undefined) tokens.push({ kind: 'strong', value: m[3] })
    else if (m[4] !== undefined) tokens.push({ kind: 'code', value: m[4] })
    else if (m[5] !== undefined) tokens.push({ kind: 'em', value: m[5] })
    last = idx + m[0].length
  }
  if (last < text.length) tokens.push({ kind: 'text', value: text.slice(last) })
  return tokens
}
