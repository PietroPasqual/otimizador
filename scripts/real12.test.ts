import { readFileSync, writeFileSync } from 'node:fs'
import { it } from 'vitest'
import { evaluateReal, type RealBuild } from '../src/games/zzz/realBuilds'

const FILE = process.env.REAL12 ?? 'real12.json'
it('avalia as 12 builds reais', () => {
  const data = JSON.parse(readFileSync(FILE, 'utf8'))
  const out: unknown[] = []
  for (const b of data.builds) {
    const ev = evaluateReal(b as RealBuild)
    if (ev.error || !ev.score) { out.push({ build: `${b.agent} M${b.mindscape} ${b.uid}`, error: ev.error }); continue }
    const sc = ev.score
    out.push({
      build: `${b.agent} M${b.mindscape} (${(b.uid ?? b.tag).slice(-4)})`,
      spec: b.specialty,
      rolls: b.usefulRollsSummary.primaryTotal,
      team: ev.teamValue && { carry: ev.teamValue.carryName, ofBench: +(100 * ev.teamValue.ofBench).toFixed(1), gain: +(100 * ev.teamValue.gainPlayer).toFixed(1) },
      erPainel: ev.initial && +ev.initial.enerRegen.toFixed(2), impactoPainel: ev.initial && Math.round(ev.initial.impact),
      nota: +(100 * (ev.composite?.overall ?? 0)).toFixed(1),
      grade: ev.composite?.grade,
      dano: +(100 * sc.normalized).toFixed(1),
      ofBench: +(100 * sc.ofBenchmark).toFixed(1),
      ofPerfect: +(100 * sc.ofPerfect).toFixed(1),
      axes: Object.fromEntries((ev.composite?.axes ?? []).map((a) => [a.key, +(100 * a.value).toFixed(1)])),
      usefulRolls: sc.usefulRolls,
      finalCrit: ev.detail ? +(ev.detail.finals[6] * 100).toFixed(1) : null,
      benchRolls: Object.fromEntries(Object.entries(sc.benchmark.rolls).map(([k, v]) => [k, +(v as number).toFixed(1)])),
      perfRolls: Object.fromEntries(Object.entries(sc.perfect.rolls).map(([k, v]) => [k, +(v as number).toFixed(1)])),
      benchMains: sc.benchmark.mains, benchSets: sc.benchmark.sets,
      w: Object.fromEntries(Object.entries(sc.weights).map(([k, v]) => [k, +(v as number).toFixed(3)])),
      painel: ev.initial && { atk: Math.round(ev.initial.atk), crit: +(ev.initial.crit_ * 100).toFixed(1), critDmg: +(ev.initial.crit_dmg_ * 100).toFixed(1), ap: Math.round(ev.initial.anomProf) },
      real: b.stats && { atk: b.stats.atk, crit: b.stats.critRate, critDmg: b.stats.critDmg, ap: b.stats.anomalyProficiency },
      valor: { build: Math.round(sc.value), bench: Math.round(sc.benchmark.value), perfect: Math.round(sc.perfect.value), base: Math.round(sc.baseline) },
    })
  }
  writeFileSync(process.env.REAL12_OUT ?? 'real12-out.json', JSON.stringify(out, null, 1))
  for (const o of out as any[]) console.log(JSON.stringify(o))
}, 3600000)
