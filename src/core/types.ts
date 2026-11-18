export interface SlotCandidates {
  ids: string[]
  sets: Uint8Array
  stats: Float64Array
}

export interface SetFilter {
  four: number | null
  two: number[]
  maxPerSet?: number
  maxOther?: number
  allowed?: number[]
  /** Cada set da lista precisa de pelo menos 2 peças (e o bônus de 2 peças dela vale sempre). */
  need2?: number[]
  /** Sets que, com 2 ou mais peças, ativariam um bônus que esta variante não conta: no máximo 1 peça cada. */
  limited?: number[]
}

export interface SolverProblem {
  dims: number
  setCount: number
  slots: SlotCandidates[]
  twoBonus: Float64Array
  fourBonus: Float64Array
  setFilter: SetFilter
  includeNoFour?: boolean
  topK: number
}

export interface Evaluator {
  evaluate(stats: Float64Array): number
  linearBound?(lo: Float64Array, hi: Float64Array, a: Float64Array, b: Float64Array): number
  maxTerms?: number
}

export interface BuildResult {
  value: number
  picks: number[]
}

export interface SearchStats {
  nodes: number
  leaves: number
  pruned: number
}

export interface SearchProgress extends SearchStats {
  tasksDone: number
  tasksTotal: number
  elapsedMs: number
  best: number
  threshold: number
}

export interface GameCompiler<Config = unknown> {
  compile(config: Config): Evaluator
}
