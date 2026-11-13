import { useMemo } from 'react'
import { BENCH_ENEMY, benchmarkScenario } from '../app/benchmark'
import { teamContext } from '../app/optimize'
import { fmtInt } from './format'
import { useStore } from '../state/store'
import { Teammate } from './TeamPanel'

/** Cenário padrão da nota: inimigo fixo e time de referência editável, iguais para qualquer conta. */
export function ReferenceScenario() {
  const state = useStore()
  const { benchTeam, agentKey } = state
  const ctx = useMemo(() => teamContext(benchmarkScenario(state, agentKey)), [state, agentKey])
  return (
    <details className="disclosure ref-scenario">
      <summary>Cenário de referência da nota</summary>
      <p className="hint">
        A nota é medida contra um inimigo fixo: vida infinita, DEF {fmtInt(BENCH_ENEMY.def)}, sem resistência e sempre atordoado, com multiplicador base de{' '}
        {BENCH_ENEMY.stunMultiplier}% (mais o bônus de atordoamento dos colegas que tiverem). O time é o abaixo, com stats fixos que não vêm dos discos da sua
        conta, para a nota ser justa para qualquer conta. Troque os colegas ou os stats à vontade; mindscape e refino vêm da sua conta.
      </p>
      {benchTeam.map((t, i) => (
        <Teammate key={i} index={i} config={t} bench view={ctx.views.find((v) => v.agentKey === t.agentKey)} />
      ))}
    </details>
  )
}
