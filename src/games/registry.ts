import type { Evaluator } from '../core/types'
import { compileZzz, type ZzzEvalConfig } from './zzz/calc'

const COMPILERS: Record<string, (config: unknown) => Evaluator> = {
  zzz: (config) => compileZzz(config as ZzzEvalConfig),
}

export function compileEvaluator(gameId: string, config: unknown): Evaluator {
  const compile = COMPILERS[gameId]
  if (!compile) throw new Error(`Jogo não suportado: ${gameId}`)
  return compile(config)
}
