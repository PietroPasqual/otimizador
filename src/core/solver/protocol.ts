import type { BuildResult, SearchStats, SetFilter, SolverProblem } from '../types'

export type ToWorker =
  | { type: 'init'; gameId: string; config: unknown; problem: SolverProblem; order: number[]; variants: SetFilter[] }
  | { type: 'task'; taskId: number; variant: number; roots: number[]; threshold: number }

export type FromWorker =
  | { type: 'ready' }
  | { type: 'progress'; taskId: number; stats: SearchStats }
  | { type: 'result'; taskId: number; results: BuildResult[]; stats: SearchStats }
  | { type: 'error'; message: string }
