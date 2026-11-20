import { Component, type ReactNode } from 'react'

/** Chave da sessão com a hora da última recarga automática. */
const RELOAD_KEY = 'helper:chunk-reload'
/** Intervalo mínimo entre recargas automáticas: se o arquivo ainda falta depois de recarregar, mostra o erro. */
const RELOAD_GAP_MS = 30_000

/**
 * Pode recarregar sozinho? Só se a última recarga automática foi há mais de 30 s, para não entrar em laço quando o
 * arquivo continua faltando (rede fora do ar). Sem sessionStorage, nunca recarrega sozinho.
 */
export function reloadAllowed(now = Date.now(), storage: Pick<Storage, 'getItem' | 'setItem'> | null = safeSession()): boolean {
  if (!storage) return false
  try {
    const last = Number(storage.getItem(RELOAD_KEY)) || 0
    if (now - last < RELOAD_GAP_MS) return false
    storage.setItem(RELOAD_KEY, String(now))
    return true
  } catch {
    return false
  }
}

function safeSession(): Storage | null {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

/**
 * Falha ao baixar uma parte do site carregada sob demanda (`lazy()`). Acontece, por exemplo, quando um deploy novo
 * troca os nomes dos arquivos com hash enquanto a página antiga ainda está aberta, ou quando a rede cai.
 */
export function isChunkLoadError(error: unknown): boolean {
  const msg = error instanceof Error ? `${error.name} ${error.message}` : String(error)
  return /ChunkLoadError|Loading chunk|dynamically imported module|Importing a module script failed|error loading dynamically/i.test(msg)
}

interface Props {
  children: ReactNode
}

interface State {
  error: unknown
}

/**
 * Proteção em volta das seções do site. Se uma seção quebrar, mostra uma tela de erro com "Recarregar" em vez de
 * deixar a página em branco. Se o erro for de download de uma parte do site (deploy novo), recarrega sozinho uma vez,
 * o que já basta para buscar os arquivos novos.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: unknown): State {
    return { error }
  }

  componentDidCatch(error: unknown) {
    if (isChunkLoadError(error) && reloadAllowed()) window.location.reload()
    // outros erros: o React já os registra no console; o usuário vê a tela de erro
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children
    const chunk = isChunkLoadError(error)
    return (
      <div className={chunk ? 'hub-error' : 'hub-error hub-error-crash'} role="alert">
        <p className="hub-error-title">{chunk ? 'O site foi atualizado' : 'Algo deu errado nesta página'}</p>
        <p className="hub-error-text">
          {chunk
            ? 'Uma parte da página não pôde ser baixada, provavelmente porque saiu uma versão nova do site ou a conexão caiu. Recarregar resolve.'
            : 'A página encontrou um erro inesperado. Recarregar costuma resolver; se continuar, volte para a página inicial.'}
        </p>
        <div className="hub-error-actions">
          <button type="button" className="hub-error-btn" onClick={() => window.location.reload()}>
            Recarregar
          </button>
          <a className="hub-error-link" href="#/">
            Página inicial
          </a>
        </div>
      </div>
    )
  }
}
