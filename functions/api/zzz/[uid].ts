/**
 * Cloudflare Pages Function: GET /api/zzz/:uid
 *
 * Repassa a consulta para a API do Enka.Network (que não libera CORS para o navegador) e guarda a resposta no cache
 * da Cloudflare pelo tempo que o Enka indica em `ttl`, como pedem as regras da API.
 * Documentação: https://github.com/EnkaNetwork/API-docs/blob/master/docs/zzz/api.md
 */

interface Ctx {
  params: { uid?: string | string[] }
  request: Request
  waitUntil(p: Promise<unknown>): void
}

const UA = 'otimizador-zzz/1.0 (+https://github.com/PietroPasqual/otimizador)'
/** tempo máximo de espera pelo Enka.Network */
const UPSTREAM_TIMEOUT_MS = 8000

const json = (body: unknown, status: number, maxAge = 0) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': maxAge ? `public, max-age=${maxAge}` : 'no-store' },
  })

export async function onRequestGet({ params, request, waitUntil }: Ctx): Promise<Response> {
  const uid = String(Array.isArray(params.uid) ? params.uid[0] : (params.uid ?? ''))
  if (!/^\d{8,10}$/.test(uid)) return json({ message: 'UID inválido', code: 'bad_uid' }, 400)

  const cache = (caches as unknown as { default: Cache }).default
  const cacheKey = new Request(new URL(`/api/zzz/${uid}`, request.url).toString(), { method: 'GET' })
  const hit = await cache.match(cacheKey)
  if (hit) return hit

  let upstream: Response
  try {
    // limite de tempo: se o Enka travar, a pessoa recebe um erro em vez de esperar indefinidamente
    upstream = await fetch(`https://enka.network/api/zzz/uid/${uid}`, {
      headers: { 'User-Agent': UA, accept: 'application/json' },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
  } catch (e) {
    const timeout = e instanceof Error && (e.name === 'TimeoutError' || e.name === 'AbortError')
    return timeout
      ? json({ message: 'Enka.Network demorou demais para responder', code: 'timeout' }, 504)
      : json({ message: 'Enka.Network indisponível', code: 'upstream' }, 502)
  }
  const body = await upstream.text()
  if (!upstream.ok) return json({ message: 'Erro no Enka.Network', code: 'upstream', status: upstream.status }, upstream.status)

  let ttl = 60
  try {
    ttl = Math.max(30, Math.min(600, Number(JSON.parse(body).ttl) || 60))
  } catch {
    return json({ message: 'Resposta inesperada do Enka.Network', code: 'upstream' }, 502)
  }
  const res = new Response(body, {
    status: 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': `public, max-age=${ttl}` },
  })
  waitUntil(cache.put(cacheKey, res.clone()))
  return res
}
