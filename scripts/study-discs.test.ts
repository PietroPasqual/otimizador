import { writeFileSync } from 'node:fs'
import { it } from 'vitest'
import { benchmarkScenario } from '../src/app/benchmark'
import { stateFor } from '../src/app/evaluate'
import { buildInput, teamContext } from '../src/app/optimize'
import { AGENTS, WENGINE_BY_KEY, defaultWengineFor } from '../src/games/zzz/data'
import { recommendedFor } from '../src/games/zzz/kit'
import { prepareZzz } from '../src/games/zzz/problem'
import { studyDiscs } from '../src/games/zzz/score'
import { DISC_SETS } from '../src/games/zzz/sets'
import { useStore } from '../src/state/store'

/**
 * Estudo dos melhores discos de cada agente: `npm run study:discs` (ONLY=Ellen,Jane para alguns agentes).
 * Grava src/games/zzz/data/bestDiscs.json; scripts/build-disc-report.py transforma em docs/melhores-discos.md.
 */
const only = process.env.ONLY?.split(',')
const r4 = (x: number) => Math.round(x * 10000) / 10000

it('estuda os discos de todos os agentes', () => {
  const out: Record<string, unknown> = { _meta: { unmodeledFour: DISC_SETS.filter((s) => s.four.length === 0).map((s) => s.key), date: '2026-11-14' } }
  for (const a of AGENTS) {
    if (only && !only.includes(a.key)) continue
    const t0 = Date.now()
    const sc = benchmarkScenario(stateFor(useStore.getState(), a.key), a.key)
    const prep = prepareZzz({ ...buildInput(sc, teamContext(sc)), discs: [] })
    const free = studyDiscs(prep, null, 10)
    const guide = studyDiscs(prep, recommendedFor(a.key), 3, 3)
    const w = defaultWengineFor(a)
    out[a.key] = {
      name: a.name,
      specialty: a.specialty,
      attribute: a.attribute,
      wengine: w ? (WENGINE_BY_KEY[w]?.name ?? w) : null,
      team: sc.teammates.map((t) => t.agentKey),
      free: {
        sets: free.sets.map((s) => ({ four: s.four, rel: r4(s.rel), twos: s.twos.map((t) => ({ two: t.two, rel: r4(t.rel) })) })),
        mains: Object.fromEntries(Object.entries(free.mains).map(([k, v]) => [k, v.map((m) => ({ main: m.main, rel: r4(m.rel) }))])),
        subs: free.subs.filter((s) => s.weight > 0.02).map((s) => ({ key: s.key, weight: r4(s.weight), rolls: r4(s.rolls) })),
      },
      guide: { sets: guide.sets.map((s) => ({ four: s.four, rel: r4(s.rel), twos: s.twos.map((t) => ({ two: t.two, rel: r4(t.rel) })) })), best: guide.best.value, mains: guide.best.mains },
      sources: (() => {
        const r = recommendedFor(a.key)
        return r ? { four: r.four, two: r.two, mains: r.mains } : null
      })(),
      freeBest: free.best.value,
      // quanto o melhor do guia rende em relação ao melhor sem restrição
      guideVsFree: r4(Math.min(1, guide.best.value / free.best.value)),
    }
    console.log(a.key, `${((Date.now() - t0) / 1000).toFixed(1)}s`, `guia/livre ${(guide.best.value / free.best.value).toFixed(3)}`)
  }
  writeFileSync(only ? '/tmp/claude-0/study-partial.json' : 'src/games/zzz/data/bestDiscs.json', JSON.stringify(out, null, 1))
}, 3600000)
