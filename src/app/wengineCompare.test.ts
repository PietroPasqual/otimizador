import { describe, expect, it } from 'vitest'
import { signatureWengine } from '../games/zzz/assets'
import { WENGINE_BY_KEY } from '../games/zzz/data'
import { sampleDiscs } from '../games/zzz/sample'
import { useStore } from '../state/store'
import { evaluateAgent } from './evaluate'
import { COMPARE_REFINE, compareWengines, wengineOptions } from './wengineCompare'

const discsOf = (agent: string) =>
  sampleDiscs(60, 7)
    .slice(0, 6)
    .map((d) => ({ ...d, location: agent }))
const stateFor = (agent: string) => {
  useStore.getState().setAgent(agent)
  return { ...useStore.getState(), discs: discsOf(agent) }
}

describe('comparador de W-Engines', () => {
  it('opções: o equipado primeiro, a assinatura no R1, A-Rank no R5, sem repetir', () => {
    const sig = signatureWengine('Ellen')!
    const opts = wengineOptions('Ellen', sig, 1)
    expect(opts[0]).toEqual({ key: sig, refine: 1, kind: 'equipped' })
    // a assinatura equipada no R1 não repete
    expect(opts.filter((o) => o.key === sig && o.refine === 1).length).toBe(1)
    expect(new Set(opts.map((o) => `${o.key}:${o.refine}`)).size).toBe(opts.length)
    for (const o of opts.slice(1)) expect(o.refine).toBe(COMPARE_REFINE[WENGINE_BY_KEY[o.key].rarity])
    expect(opts.some((o) => o.kind === 'a' && o.refine === 5)).toBe(true)
    // a assinatura em outro refino vira opção à parte
    const r3 = wengineOptions('Ellen', sig, 3)
    expect(r3.filter((o) => o.key === sig).map((o) => o.refine).sort()).toEqual([1, 3])
  })

  it('o equipado é a base (0%) e bate com a avaliação do agente; as outras armas mudam o dano', () => {
    const st = stateFor('Ellen')
    const sig = signatureWengine('Ellen')!
    const opts = wengineOptions('Ellen', sig, 1)
    const rows = compareWengines(st, 'Ellen', opts)!
    expect(rows.length).toBe(opts.length)
    const ev = evaluateAgent({ ...st, wengineKey: sig, wengineByAgent: { ...st.wengineByAgent, Ellen: sig } }, 'Ellen')
    expect(rows[0].diff).toBe(0)
    expect(rows[0].value).toBeCloseTo(ev.detail!.total, 6)
    expect(rows.slice(1).some((r) => Math.abs(r.diff) > 0.001)).toBe(true)
    expect(rows.every((r) => Number.isFinite(r.value) && Number.isFinite(r.diff))).toBe(true)
  })

  it('suporte, atordoamento e defesa comparam o Valor no time (o dano do atacante com os buffs dele)', () => {
    const st = stateFor('Soukaku')
    const sig = signatureWengine('Soukaku')!
    const rows = compareWengines(st, 'Soukaku', wengineOptions('Soukaku', sig, 1))!
    const tv = evaluateAgent({ ...st, wengineKey: sig, wengineByAgent: { ...st.wengineByAgent, Soukaku: sig } }, 'Soukaku').teamValue!
    expect(rows[0].value).toBeCloseTo(tv.player, 6)
  })

  it('sem discos equipados não há o que comparar', () => {
    useStore.getState().setAgent('Ellen')
    const st = { ...useStore.getState(), discs: [] }
    expect(compareWengines(st, 'Ellen', wengineOptions('Ellen', signatureWengine('Ellen')!, 1))).toBeNull()
  })

  it('não altera o estado do site: o W-Engine equipado continua o mesmo', () => {
    const st = stateFor('Ellen')
    const before = JSON.stringify([st.wengineKey, st.wengineByAgent, st.progressByAgent])
    compareWengines(st, 'Ellen', wengineOptions('Ellen', signatureWengine('Ellen')!, 1))
    expect(JSON.stringify([st.wengineKey, st.wengineByAgent, st.progressByAgent])).toBe(before)
  })

  it('quando não há W-Engine equipado, usa "sem arma" como base (0%) e todas as armas reais melhoram o resultado', () => {
    const st = { ...stateFor('Ellen'), wengineKey: null, wengineByAgent: {} }
    const opts = wengineOptions('Ellen', null, 1)
    expect(opts[0]).toEqual({ key: '', refine: 1, kind: 'equipped' })
    const rows = compareWengines(st, 'Ellen', opts)!
    expect(rows.length).toBe(opts.length)
    expect(rows[0].diff).toBe(0)
    expect(rows.slice(1).every((r) => r.diff > 0)).toBe(true)
  })

  it('suporta sRefine=5 para comparar W-Engines S-Rank no refino máximo', () => {
    const sig = signatureWengine('Ellen')!
    const opts = wengineOptions('Ellen', sig, 1, 5)
    const sOptions = opts.slice(1).filter((o) => WENGINE_BY_KEY[o.key].rarity === 'S')
    expect(sOptions.length).toBeGreaterThan(0)
    expect(sOptions.every((o) => o.refine === 5)).toBe(true)
    expect(opts.some((o) => o.key === sig && o.refine === 5)).toBe(true)
  })
})

