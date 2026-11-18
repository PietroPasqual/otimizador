/**
 * Avalia as expressões dos kits extraídas das fichas do Zenless Optimizer (scripts/extract-zzz-kits.py).
 *
 * O resultado é um número ou, quando o buff depende de um stat do próprio agente (ex.: Paixão da Jane, que depende da
 * Proficiência final), uma função linear com limites: clamp(a + b·stat, lo, hi). Esse formato vira uma conversão no
 * motor de dano (calc.ts), que recalcula o buff para cada build.
 */

export type Expr =
  | number
  | null
  | { op: 'sum' | 'prod' | 'min' | 'max'; args: Expr[] }
  | { cmp: 'GE' | 'GT' | 'LT' | 'EQ' | 'NE'; a: Expr; b: Expr; then: Expr; else: Expr }
  | { if: string; then: Expr; else: Expr }
  | { list: string; map: Record<string, Expr> }
  | { condref: string }
  | { numc: string }
  | { sub: Expr; arr: number[] }
  | { v: string }
  | { stat: string }
  | { tstat: string }
  | { str: string }
  | { teamCount: Record<string, string> }
  | { specEq: Expr }

export interface Lin {
  src: string
  a: number
  b: number
  lo: number
  hi: number
  /** Limiar mínimo da fonte para ativar o efeito (abaixo dele vale 0). */
  minSrc?: number
}

export type Val = number | Lin

export interface ExprEnv {
  core: number
  mindscape: number
  skill: number
  phase: number
  potential: number
  /** Valor de cada condicional: 0/1, stacks ou a opção escolhida. */
  cond: (name: string) => number | string
  attribute: string
  specialty: string
  faction: string
  key: string
  /** Especialidade de quem recebe o buff (buffs de time que valem só para certos agentes). */
  targetSpecialty: string
  /** W-Engine da mesma especialidade de quem o usa. */
  specMatch: boolean
  teamCount: (kind: string, value: string) => number
  /** Stat de quem dá o buff. Sem isso, o resultado vira Lin (depende da build). */
  stat?: (name: string) => number
  /** Stat de quem recebe (raro). */
  tstat?: (name: string) => number
}

export class ExprUnsupported extends Error {}

const isLin = (x: Val): x is Lin => typeof x === 'object'
const asNum = (x: Val): number => {
  if (isLin(x)) throw new ExprUnsupported('valor depende de stat aqui')
  return x
}

function sameInitialCombatPair(a: string, b: string): string | null {
  const ma = /^(initial|combat)\.(.+)$/.exec(a)
  const mb = /^(initial|combat)\.(.+)$/.exec(b)
  if (ma && mb && ma[1] !== mb[1] && ma[2] === mb[2]) return `final.${ma[2]}`
  return null
}

function add(x: Val, y: Val): Val {
  if (!isLin(x) && !isLin(y)) return x + y
  if (isLin(x) && !isLin(y)) {
    if (y === 0) return x
    if (x.minSrc !== undefined) throw new ExprUnsupported('soma constante em degrau de stat')
    return { ...x, a: x.a + y, lo: x.lo + y, hi: x.hi + y }
  }
  if (!isLin(x) && isLin(y)) return add(y, x)
  const p = x as Lin
  const q = y as Lin
  if (p.minSrc === undefined && q.minSrc === undefined && p.lo === -Infinity && p.hi === Infinity && q.lo === -Infinity && q.hi === Infinity) {
    if (p.src === q.src) return { src: p.src, a: p.a + q.a, b: p.b + q.b, lo: -Infinity, hi: Infinity }
    const combined = sameInitialCombatPair(p.src, q.src)
    if (combined && Math.abs(p.b - q.b) < 1e-12) return { src: combined, a: p.a + q.a, b: p.b, lo: -Infinity, hi: Infinity }
  }
  throw new ExprUnsupported('soma de dois termos com stat')
}

function mul(x: Val, y: Val): Val {
  if (!isLin(x) && !isLin(y)) return x * y
  if (isLin(x) && isLin(y)) throw new ExprUnsupported('produto de dois termos com stat')
  const l = (isLin(x) ? x : y) as Lin
  const k = (isLin(x) ? y : x) as number
  if (k === 0) return 0
  const lo = l.lo * k
  const hi = l.hi * k
  return { ...l, a: l.a * k, b: l.b * k, lo: k > 0 ? lo : hi, hi: k > 0 ? hi : lo }
}

function clampLin(x: Val, lo: number, hi: number): Val {
  if (!isLin(x)) return Math.min(hi, Math.max(lo, x))
  return { ...x, lo: Math.max(x.lo, lo), hi: Math.min(x.hi, hi) }
}

function cmp(op: string, a: number | string, b: number | string): boolean {
  switch (op) {
    case 'GE':
      return a >= b
    case 'GT':
      return a > b
    case 'LT':
      return a < b
    case 'EQ':
      return a === b
    default:
      return a !== b
  }
}

function scalar(e: Expr, env: ExprEnv): number | string {
  if (e !== null && typeof e === 'object' && 'str' in e) return e.str
  if (e !== null && typeof e === 'object' && 'v' in e) {
    const v = variable(e.v, env)
    return v
  }
  return asNum(evalExpr(e, env))
}

function variable(name: string, env: ExprEnv): number | string {
  switch (name) {
    case 'core':
      return env.core
    case 'mindscape':
      return env.mindscape
    case 'skill':
      return env.skill
    case 'phase':
      return env.phase
    case 'potential':
      return env.potential
    case 'attribute':
      return env.attribute
    case 'specialty':
      return env.specialty
    case 'faction':
      return env.faction
    case 'key':
      return env.key
    case 'targetSpecialty':
      return env.targetSpecialty
    case 'teamMaxInitialAtk':
      return 1
    default:
      return 0
  }
}

export function evalExpr(e: Expr, env: ExprEnv): Val {
  if (e === null || e === undefined) return 0
  if (typeof e === 'number') return e
  if ('op' in e) {
    const vals = e.args.map((a) => evalExpr(a, env))
    if (e.op === 'sum') return vals.reduce<Val>((acc, v) => add(acc, v), 0)
    if (e.op === 'prod') return vals.reduce<Val>((acc, v) => mul(acc, v), 1)
    const nums = vals.filter((v): v is number => !isLin(v))
    const lins = vals.filter(isLin)
    if (lins.length > 1) throw new ExprUnsupported(`${e.op} de dois termos com stat`)
    if (e.op === 'min') {
      const c = nums.length ? Math.min(...nums) : Infinity
      return lins.length ? clampLin(lins[0], -Infinity, c) : c
    }
    const c = nums.length ? Math.max(...nums) : -Infinity
    return lins.length ? clampLin(lins[0], c, Infinity) : c
  }
  if ('cmp' in e) {
    if (!env.stat && (e.cmp === 'GE' || e.cmp === 'GT')) {
      const av = evalExpr(e.a, env)
      if (isLin(av) && av.b === 1 && av.a === 0 && av.minSrc === undefined) {
        const bv = scalar(e.b, env)
        const tv = evalExpr(e.then, env)
        const fv = evalExpr(e.else, env)
        if (typeof bv === 'number' && !isLin(tv) && !isLin(fv) && fv === 0 && tv >= 0) {
          if (tv === 0) return 0
          return { src: av.src, a: tv, b: 0, lo: 0, hi: tv, minSrc: e.cmp === 'GT' ? bv + 1e-9 : bv }
        }
      }
    }
    const a = scalar(e.a, env)
    const b = scalar(e.b, env)
    return evalExpr(cmp(e.cmp, a, b) ? e.then : e.else, env)
  }
  if ('if' in e) {
    const c = env.cond(e.if)
    return evalExpr(c && c !== '0' ? e.then : e.else, env)
  }
  if ('list' in e) {
    const c = env.cond(e.list)
    const branch = e.map[String(c)]
    return branch === undefined ? 0 : evalExpr(branch, env)
  }
  if ('condref' in e || 'numc' in e) {
    const c = env.cond('condref' in e ? e.condref : e.numc)
    return typeof c === 'number' ? c : Number(c) || 0
  }
  if ('sub' in e) {
    const i = asNum(evalExpr(e.sub, env))
    return e.arr[Math.max(0, Math.min(e.arr.length - 1, Math.round(i)))] ?? 0
  }
  if ('v' in e) {
    const v = variable(e.v, env)
    return typeof v === 'number' ? v : 0
  }
  if ('stat' in e) {
    if (env.stat) return env.stat(e.stat)
    return { src: e.stat, a: 0, b: 1, lo: -Infinity, hi: Infinity }
  }
  if ('tstat' in e) {
    if (env.tstat) return env.tstat(e.tstat)
    throw new ExprUnsupported('stat de quem recebe')
  }
  if ('str' in e) throw new ExprUnsupported('texto onde se esperava número')
  if ('teamCount' in e) {
    const [kind, value] = Object.entries(e.teamCount)[0]
    return env.teamCount(kind, value)
  }
  if ('specEq' in e) return env.specMatch ? evalExpr(e.specEq, env) : 0
  throw new ExprUnsupported('expressão desconhecida')
}

/** Avalia trocando qualquer dependência de stat por um valor de referência (usado quando a forma não é linear). */
export function evalNominal(e: Expr, env: ExprEnv, nominal: (stat: string) => number): number {
  const v = evalExpr(e, { ...env, stat: env.stat ?? nominal })
  return isLin(v) ? 0 : v
}

export function linValue(l: Lin, x: number): number {
  if (l.minSrc !== undefined && x < l.minSrc) return 0
  return Math.min(l.hi, Math.max(l.lo, l.a + l.b * x))
}

export { isLin }
