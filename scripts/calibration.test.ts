import { writeFileSync } from 'node:fs'
import { it } from 'vitest'
import { evaluateAgent } from '../src/app/evaluate'
import { AGENTS } from '../src/games/zzz/data'
import { roleOf, rotationFor } from '../src/games/zzz/rotation'
import { demoBuild } from '../src/games/zzz/sampleBuilds'
import { useStore } from '../src/state/store'

/** Calibração: `npm run calibration` compara as 62 avaliações com energia e atordoamento desligados (antes) e ligados (depois). */
it('compara antes e depois', () => {
  const out: Record<string, unknown> = {}
  const base = useStore.getState()
  for (const a of AGENTS) {
    // build de exemplo de qualidade média (0,6), igual nos dois casos (montada pelo dano, sem energia nem atordoamento)
    const mine = demoBuild(a.key, 0.6, 11).map((d) => ({ ...d, location: a.key }))
    const run = (on: boolean) => {
      const ev = evaluateAgent({ ...base, discs: mine, energyLimit: on, stunModel: on }, a.key)
      const sc = ev.score!
      return {
        grade: ev.composite?.grade ?? sc.grade,
        norm: ev.composite?.overall ?? sc.normalized,
        damageNorm: sc.normalized,
        axes: ev.composite?.axes.map((a) => ({ key: a.key, value: a.value })) ?? [],
        bench: sc.benchmark.value,
        perfect: sc.perfect.value,
        base: sc.baseline,
        total: ev.detail!.total,
        m6: sc.benchmark.mains['6'],
        m4: sc.benchmark.mains['4'],
        er: ev.detail!.finals[F_ER],
        impact: ev.detail!.finals[F_IMPACT],
        energy: ev.energy && { factor: ev.energy.report.factor, loss: ev.energy.loss, need: ev.energy.model.need, income: ev.energy.report.income, erFull: ev.energy.report.erForFull },
        stun: ev.stun && { uptime: ev.stun.report.uptime, loss: ev.stun.loss, fill: ev.stun.report.fill, gain10: ev.stun.gainPer10 },
      }
    }
    out[a.key] = { name: a.name, specialty: a.specialty, role: roleOf(a.key), rotation: rotationFor(a.key), before: run(false), after: run(true) }
  }
  writeFileSync('docs/calibracao.json', JSON.stringify(out, null, 1))
}, 3600000)

import { F } from '../src/games/zzz/calc'
const F_ER = F.enerRegen
const F_IMPACT = F.impact
