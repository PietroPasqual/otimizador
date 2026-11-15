import { describe, expect, it } from 'vitest'
import { benchmarkScenario } from '../../app/benchmark'
import { evaluateAgent, stateFor } from '../../app/evaluate'
import { buildInput, teamContext } from '../../app/optimize'
import { useStore } from '../../state/store'
import { compileRow, compileZzz, describeFull, F, FINAL_COUNT, type ResolvedRow, rowDamage } from './calc'
import { AGENTS } from './data'
import { defaultRows } from './defaults'
import { IDX, type StatKey } from './layout'
import { recommendedFor } from './kit'
import { prepareZzz } from './problem'
import { sampleDiscs } from './sample'
import { benchmarkReference, BUILD_GRADES, gradeOf, makeFullEvaluator } from './score'
import type { EnemyConfig } from './types'

/**
 * Validação do cálculo de dano. Três tipos de prova:
 *  1. Âncoras: números publicados por fontes independentes que o motor precisa reproduzir.
 *  2. Oráculo: a fórmula reescrita à parte, direto do texto das fontes, contra o motor em milhares de casos aleatórios.
 *     (Prova que a implementação segue a fórmula; que a fórmula é a do jogo é o que as âncoras e as fontes sustentam.)
 *  3. Varredura dos 62 agentes: propriedades que o dano precisa cumprir em qualquer agente.
 */

const LEVEL_FACTOR = 794 // coeficiente de nível 60+ (wiki), igual ao do motor

const blank = () => ({ v: new Float64Array(Object.keys(IDX).length), f: new Float64Array(FINAL_COUNT) })
const standardRow = (over: Partial<ResolvedRow> = {}) =>
  compileRow({ id: 'x', label: 'x', kind: 'standard', damageType: 'basic', attribute: 'physical', scaling: 'atk', multiplier: 100, count: 1, ...over })
const enemyOf = (over: Partial<EnemyConfig> = {}): EnemyConfig => ({ def: 953, res: 0, stunned: false, stunMultiplier: 150, ...over })

describe('âncoras: números publicados que o motor reproduz', () => {
  const dmgPen = (pen: number, dmgBonus = 0) => {
    const { v, f } = blank()
    f[F.atk] = 1000
    f[F.pen_] = pen
    v[IDX.dmg_physical] = dmgBonus
    return rowDamage(v, f, standardRow(), enemyOf(), 'avg')
  }

  it('fator de DEF de um chefe nível 60 (DEF 953, coeficiente 794) = 0,4545 (141store, wiki)', () => {
    const { v, f } = blank()
    f[F.atk] = 1000
    const d = rowDamage(v, f, standardRow(), enemyOf(), 'avg')
    expect(d / 1000).toBeCloseTo(LEVEL_FACTOR / (LEVEL_FACTOR + 953), 12)
    expect(d / 1000).toBeCloseTo(0.4545, 4)
  })

  it('10% de PEN Ratio vale ~5,77% do dano a 0% de PEN e ~12% a 90% de PEN (141store: retorno crescente)', () => {
    expect(dmgPen(0.1) / dmgPen(0) - 1).toBeCloseTo(0.0577, 3)
    expect(dmgPen(1.0) / dmgPen(0.9) - 1).toBeCloseTo(0.12, 3)
  })

  it('PEN Ratio 24% passa +30% de Dano Elemental quando o bônus de dano total chega a ~199% (141store)', () => {
    let cross = 0
    for (let b = 0; b < 5; b += 0.0005) {
      if (dmgPen(0.24, b) >= dmgPen(0, b + 0.3)) {
        cross = b
        break
      }
    }
    expect(1 + cross).toBeGreaterThan(1.98)
    expect(1 + cross).toBeLessThan(2.0)
  })

  it('multiplicador de nível da anomalia no nível 60 = 1 + (60 − 1)/59 = 2 (wiki; o gist dá 1,997)', () => {
    const { v, f } = blank()
    f[F.atk] = 1000
    f[F.anomProf] = 100
    const row = compileRow({ id: 'a', label: 'a', kind: 'anomaly', damageType: 'other', attribute: 'physical', scaling: 'atk', multiplier: 100, count: 1 })
    const noDef = enemyOf({ def: 0 })
    // 1000 ATK × 100% × Proficiência 100/100 × nível 2,0 × DEF 1 × RES 1
    expect(rowDamage(v, f, row, noDef, 'avg')).toBeCloseTo(1000 * 1 * 1 * 2, 9)
  })

  it('Sheer ignora a DEF do inimigo', () => {
    const { v, f } = blank()
    f[F.sheerForce] = 1000
    const sheer = compileRow({ id: 's', label: 's', kind: 'sheer', damageType: 'basic', attribute: 'physical', scaling: 'atk', multiplier: 100, count: 1 })
    expect(rowDamage(v, f, sheer, enemyOf({ def: 5000 }), 'avg')).toBeCloseTo(rowDamage(v, f, sheer, enemyOf({ def: 0 }), 'avg'), 9)
  })
})

describe('oráculo: a fórmula reescrita à parte contra o motor', () => {
  // gerador pseudoaleatório com semente fixa
  const rng = (seed: number) => () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  /** Dano de uma linha, direto da fórmula do Zenless Optimizer / wiki (ver comentários). */
  function oracle(c: {
    kind: 'standard' | 'sheer' | 'anomaly' | 'disorder'
    mv: number
    count: number
    s: Record<string, number>
    r: Record<string, number>
    enemy: EnemyConfig
    avg: boolean
  }): number {
    const { s, r, enemy } = c
    // zona de dano: 1 + soma dos bônus (geral, atributo, tipo de golpe, tipo de dano, extras de conversão, bônus do golpe)
    const bonus = 1 + s.dmg + s.attrDmg + s.typeDmg + (c.kind === 'anomaly' ? s.anomalyDmg : c.kind === 'disorder' ? s.disorderDmg : 0) + s.dmgExtra + r.bonus
    // zona de resistência: 1 − RES + redução + ignorar
    const res = 1 - enemy.res + s.resRed + s.resIgn + r.resIgn
    // zona de vulnerabilidade e de atordoamento
    let other = (1 + s.dmgInc) * (enemy.stunned ? enemy.stunMultiplier / 100 + s.stunBonus : 1)
    // zona de DEF: coeficiente / (coeficiente + DEF efetiva); a DEF efetiva usa redução e ignorar aditivas, PEN% e PEN fixo
    const def = c.kind === 'sheer' ? 1 : LEVEL_FACTOR / (LEVEL_FACTOR + Math.max(0, enemy.def * Math.max(0, 1 - s.defRed - s.defIgn - r.defIgn) * (1 - s.pen_) - s.pen))
    let base: number
    let crit: number
    if (c.kind === 'standard' || c.kind === 'sheer') {
      const cr = Math.min(1, Math.max(0, s.crit_ + r.crit))
      crit = c.avg ? 1 + cr * (s.crit_dmg_ + r.critDmg) : 1 + s.crit_dmg_ + r.critDmg
      other *= 1 + s.direct
      if (c.kind === 'sheer') {
        base = (c.mv / 100) * s.sheerForce
        other *= 1 + s.sheerDmg
      } else base = (c.mv / 100) * s.atk
    } else {
      base = (c.mv / 100) * s.atk * (1 + s.anomBase)
      if (c.kind === 'anomaly') {
        const acd = s.anomCritDmgV + s.anomCritDmgF + r.critDmg
        crit = c.avg ? 1 + Math.min(1, Math.max(0, s.anomCritV + s.anomCritF)) * acd : 1 + acd
      } else crit = 1 // Disorder não crita
      // Proficiência de Anomalia ÷ 100 e multiplicador de nível 1 + (60 − 1)/59
      other *= (1 + (c.kind === 'anomaly' ? s.buffAnomaly : s.buffDisorder)) * (s.anomProf / 100) * (1 + 59 / 59)
      if (r.scaleStat) base *= r.scalePer * r.scaleStat
      if (r.stunScale && enemy.stunned) base *= 1 + r.stunScale
    }
    return base * (1 + r.mult) * crit * bonus * def * res * other * c.count
  }

  it('standard, sheer, anomalia e Disorder: motor = oráculo em 4.000 casos aleatórios (erro relativo < 1e-12)', () => {
    const rand = rng(20261113)
    const u = (lo: number, hi: number) => lo + (hi - lo) * rand()
    const kinds = ['standard', 'sheer', 'anomaly', 'disorder'] as const
    let worst = 0
    for (let i = 0; i < 4000; i++) {
      const kind = kinds[i % 4]
      const s = {
        dmg: u(0, 1), attrDmg: u(0, 1.2), typeDmg: u(0, 0.5), anomalyDmg: u(0, 0.8), disorderDmg: u(0, 0.8), dmgExtra: u(0, 0.4),
        resRed: u(0, 0.3), resIgn: u(0, 0.3), dmgInc: u(0, 0.5), stunBonus: u(0, 0.5), defRed: u(0, 0.3), defIgn: u(0, 0.3),
        pen_: u(0, 0.6), pen: u(0, 300), direct: u(0, 0.5), sheerDmg: u(0, 0.5), anomBase: u(0, 0.5), buffAnomaly: u(0, 0.5), buffDisorder: u(0, 0.5),
        atk: u(1500, 5000), sheerForce: u(1500, 5000), crit_: u(0, 1.4), crit_dmg_: u(0.5, 3), anomProf: u(80, 500),
        anomCritV: u(0, 0.5), anomCritF: u(0, 0.5), anomCritDmgV: u(0, 1), anomCritDmgF: u(0, 1),
      }
      const withScale = kind === 'anomaly' || kind === 'disorder' ? rand() < 0.3 : false
      const r = {
        bonus: u(0, 0.5), crit: u(0, 0.2), critDmg: u(0, 0.5), defIgn: u(0, 0.3), resIgn: u(0, 0.3), mult: u(0, 0.5),
        scaleStat: withScale ? s.anomProf : 0, scalePer: withScale ? u(0.001, 0.02) : 0, stunScale: withScale ? u(0, 0.6) : 0,
      }
      const row = compileRow({
        id: 'r', label: 'r', kind, damageType: 'basic', attribute: 'physical', scaling: 'atk',
        multiplier: u(50, 5000), count: 1 + Math.floor(u(0, 20)), bonus: r.bonus, crit: r.crit, critDmg: r.critDmg, defIgn: r.defIgn, resIgn: r.resIgn, mult: r.mult,
        ...(withScale ? { scaleStat: 'anomProf' as const, scalePer: r.scalePer, stunScale: r.stunScale } : {}),
      })
      const enemy = enemyOf({ def: u(0, 1500), res: u(-0.2, 0.4), stunned: rand() < 0.5, stunMultiplier: u(100, 200) })
      const avg = rand() < 0.5
      const { v, f } = blank()
      v[IDX.dmg_] = s.dmg
      v[IDX.dmg_physical] = s.attrDmg
      v[IDX.dmg_basic] = s.typeDmg
      v[IDX.dmg_anomaly] = s.anomalyDmg
      v[IDX.dmg_disorder] = s.disorderDmg
      v[IDX.resRed_] = s.resRed
      v[IDX.resIgn_] = s.resIgn
      v[IDX.dmgInc_] = s.dmgInc
      v[IDX.stunBonus_] = s.stunBonus
      v[IDX.defRed_] = s.defRed
      v[IDX.defIgn_] = s.defIgn
      v[IDX.direct_dmg_] = s.direct
      v[IDX.sheer_dmg_] = s.sheerDmg
      v[IDX.anom_base_] = s.anomBase
      v[IDX.buff_anomaly_] = s.buffAnomaly
      v[IDX.buff_disorder_] = s.buffDisorder
      v[IDX.anom_crit_] = s.anomCritV
      v[IDX.anom_crit_dmg_] = s.anomCritDmgV
      f[F.dmgExtra] = s.dmgExtra
      f[F.atk] = s.atk
      f[F.sheerForce] = s.sheerForce
      f[F.crit_] = s.crit_
      f[F.crit_dmg_] = s.crit_dmg_
      f[F.pen_] = s.pen_
      f[F.pen] = s.pen
      f[F.anomProf] = s.anomProf
      f[F.anomCrit] = s.anomCritF
      f[F.anomCritDmg] = s.anomCritDmgF
      const got = rowDamage(v, f, row, enemy, avg ? 'avg' : 'crit')
      const want = oracle({ kind, mv: row.row.multiplier, count: row.row.count, s, r, enemy, avg })
      const err = Math.abs(got - want) / Math.max(1, Math.abs(want))
      worst = Math.max(worst, err)
      expect(err, `caso ${i} (${kind})`).toBeLessThan(1e-12)
    }
    expect(worst).toBeLessThan(1e-12)
  })
})

describe('varredura dos 62 agentes no cenário de referência', () => {
  const GOOD: StatKey[] = ['atk_', 'crit_dmg_', 'dmg_', 'defRed_', 'resRed_', 'dmgInc_', 'pen_', 'pen', 'anomProf', 'anom_base_', 'buff_anomaly_', 'direct_dmg_', 'c_atk_', 'c_crit_dmg_']

  const prepOf = (key: string) => {
    const sc = benchmarkScenario(stateFor(useStore.getState(), key), key)
    return prepareZzz({ ...buildInput(sc, teamContext(sc)), discs: [] })
  }

  it('dano finito e positivo; evaluate, describeFull e makeFullEvaluator concordam; nenhum stat bom derruba o dano', () => {
    for (const a of AGENTS) {
      const prep = prepOf(a.key)
      const ev = makeFullEvaluator(prep.config)
      const { full } = benchmarkReference(prep, recommendedFor(a.key))
      const v0 = ev(full)
      expect(Number.isFinite(v0) && v0 > 0, `${a.key}: dano ${v0}`).toBe(true)
      expect(describeFull(prep.config, full).total, a.key).toBeCloseTo(v0, 4)
      for (const k of GOOD) {
        const w = Float64Array.from(full)
        w[IDX[k]] += k === 'pen' || k === 'anomProf' ? 5 : 0.05
        expect(ev(w), `${a.key}: subir ${k}`).toBeGreaterThanOrEqual(v0 * (1 - 1e-9))
      }
    }
  }, 120000)

  it('limite superior da busca nunca fica abaixo do dano real, em todos os agentes', () => {
    for (const a of AGENTS) {
      const prep = prepOf(a.key)
      const ev = compileZzz(prep.config)
      if (!ev.linearBound) continue
      const dims = prep.config.active.length
      const lo = new Float64Array(dims)
      const hi = Float64Array.from({ length: dims }, (_, i) => 4 * (i % 3 === 0 ? 0.3 : 20))
      const A = new Float64Array(prep.config.rows.length * dims)
      const B = new Float64Array(prep.config.rows.length)
      const n = ev.linearBound(lo, hi, A, B)
      if (!n) continue
      for (let trial = 0; trial < 6; trial++) {
        const s = Float64Array.from(hi, (h, i) => lo[i] + ((((trial + 1) * 37 + i * 11) % 17) / 17) * (h - lo[i]))
        let bound = 0
        for (let t = 0; t < n; t++) {
          let acc = B[t]
          for (let k = 0; k < dims; k++) acc += A[t * dims + k] * s[k]
          bound += Math.exp(acc)
        }
        expect(ev.evaluate(s), `${a.key} tentativa ${trial}`).toBeLessThanOrEqual(bound * (1 + 1e-9))
      }
    }
  }, 120000)

  it('combos: rupturas usam Sheer, a Claret escala em DEF, anomalia tem linha de anomalia, nada inválido', () => {
    for (const a of AGENTS) {
      const rows = defaultRows(a)
      expect(rows.length, a.key).toBeGreaterThan(0)
      for (const r of rows) {
        expect(Number.isFinite(r.multiplier) && r.multiplier > 0, `${a.key}: ${r.label}`).toBe(true)
        expect(Number.isFinite(r.count) && r.count >= 0, `${a.key}: ${r.label} contagem`).toBe(true) // fracionária: rotação de 30 s
        if (r.trigger) expect(r.kind, `${a.key}: ${r.label}`).toBe('anomaly')
      }
      if (a.specialty === 'rupture') expect(rows.every((r) => r.kind === 'sheer'), a.key).toBe(true)
      else expect(rows.some((r) => r.kind === 'sheer'), a.key).toBe(false)
      if (a.specialty === 'armorer') expect(rows.every((r) => r.scaling === 'def'), a.key).toBe(true)
      if (a.specialty === 'anomaly') expect(rows.some((r) => r.kind === 'anomaly'), a.key).toBe(true)
    }
  })

  it('nota: referências em ordem (base < benchmark <= perfeita), tudo finito e a faixa bate com a nota', () => {
    const discs = sampleDiscs(60, 7).slice(0, 6)
    for (const a of AGENTS) {
      const own = discs.map((d) => ({ ...d, location: a.key }))
      const ev = evaluateAgent({ ...useStore.getState(), discs: own }, a.key)
      expect(ev.error, a.key).toBeNull()
      const sc = ev.score!
      expect(sc.baseline, a.key).toBeLessThan(sc.benchmark.value)
      expect(sc.benchmark.value, a.key).toBeLessThanOrEqual(sc.perfect.value * (1 + 1e-9))
      for (const x of [sc.value, sc.normalized, sc.ofBenchmark, sc.ofPerfect, sc.ofSameSets]) expect(Number.isFinite(x), a.key).toBe(true)
      expect(sc.grade, a.key).toBe(gradeOf(sc.normalized, BUILD_GRADES, sc.verified))
      for (const d of sc.discs) expect(d.normalizedAfter, `${a.key} disco ${d.disc.slotKey}`).toBeGreaterThanOrEqual(sc.normalized - 1e-9)
    }
  }, 180000)
})
